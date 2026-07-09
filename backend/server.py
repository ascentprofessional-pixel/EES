from fastapi import FastAPI, APIRouter, UploadFile, File, Form, HTTPException, Response
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import asyncio
import resend
import requests
import base64


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Resend configuration
resend.api_key = os.environ.get('RESEND_API_KEY', '')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
ADMIN_EMAIL = os.environ.get('ADMIN_EMAIL', 'contact@ecoenergy.fr')

# Emergent Object Storage configuration
STORAGE_URL = "https://integrations.emergentagent.com/objstore/api/v1/storage"
EMERGENT_KEY = os.environ.get("EMERGENT_LLM_KEY", "")
APP_NAME = os.environ.get("APP_NAME", "ecoenergy")
storage_key: Optional[str] = None

MIME_TYPES = {
    "jpg": "image/jpeg", "jpeg": "image/jpeg", "png": "image/png",
    "gif": "image/gif", "webp": "image/webp",
}


def init_storage() -> Optional[str]:
    """Initialize storage session. Returns reusable storage_key."""
    global storage_key
    if storage_key:
        return storage_key
    if not EMERGENT_KEY:
        return None
    try:
        resp = requests.post(
            f"{STORAGE_URL}/init",
            json={"emergent_key": EMERGENT_KEY},
            timeout=30,
        )
        resp.raise_for_status()
        storage_key = resp.json()["storage_key"]
        return storage_key
    except Exception as e:
        logging.getLogger(__name__).error(f"Storage init failed: {e}")
        return None


def put_object(path: str, data: bytes, content_type: str) -> dict:
    """Upload a file to object storage."""
    key = init_storage()
    if not key:
        raise RuntimeError("Storage not initialized")
    resp = requests.put(
        f"{STORAGE_URL}/objects/{path}",
        headers={"X-Storage-Key": key, "Content-Type": content_type},
        data=data,
        timeout=120,
    )
    resp.raise_for_status()
    return resp.json()


def get_object(path: str) -> tuple:
    """Download a file from object storage. Returns (content_bytes, content_type)."""
    key = init_storage()
    if not key:
        raise RuntimeError("Storage not initialized")
    resp = requests.get(
        f"{STORAGE_URL}/objects/{path}",
        headers={"X-Storage-Key": key},
        timeout=60,
    )
    resp.raise_for_status()
    return resp.content, resp.headers.get("Content-Type", "application/octet-stream")

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str


# Eligibility Models
class EligibilityRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    
    # Logement
    housing_type: str  # "maison" ou "appartement"
    ownership_status: str  # "proprietaire" ou "locataire"
    construction_year: Optional[int] = None
    surface: int  # en m²
    postal_code: str  # Code postal
    heating_type: Optional[str] = None  # Type de chauffage (optional for legacy data)
    zone: Optional[str] = None  # Calculé à partir du code postal
    
    # Foyer
    annual_income: int  # Revenu fiscal de référence
    occupants: int  # Nombre d'occupants
    
    # Contact
    first_name: str
    last_name: str
    email: EmailStr
    phone: str
    
    # Metadata
    is_eligible: bool = False
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class EligibilityRequestCreate(BaseModel):
    housing_type: str
    ownership_status: str
    construction_year: Optional[int] = None
    surface: int
    postal_code: str
    heating_type: str
    zone: Optional[str] = None
    annual_income: int
    occupants: int
    first_name: str
    last_name: str
    email: EmailStr
    phone: str


# Contact Models
class ContactRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: str
    message: Optional[str] = None
    address: Optional[str] = None
    isolation_type: Optional[str] = None
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactRequestCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    message: Optional[str] = None
    address: Optional[str] = None
    isolation_type: Optional[str] = None


# Review Models
class Review(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    city: str
    review: str
    rating: int = 5
    image_path: Optional[str] = None  # storage path in object store
    status: str = "pending"  # pending | approved | rejected
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


# Helper function to check eligibility
def check_eligibility(annual_income: int, occupants: int, zone: str, housing_type: str, ownership_status: str, construction_year: Optional[int]) -> bool:
    """
    Vérifie l'éligibilité selon les critères de l'isolation à 1 euro
    Basé sur les barèmes ANAH pour revenus très modestes
    """
    # Le logement doit avoir plus de 2 ans
    if construction_year and datetime.now().year - construction_year < 2:
        return False
    
    # Barèmes ANAH 2025 pour revenus très modestes (Province)
    income_thresholds_province = {
        1: 16470,
        2: 24145,
        3: 29060,
        4: 33930,
        5: 38810,
    }
    
    # Barèmes ANAH 2025 pour revenus très modestes (Île-de-France)
    income_thresholds_idf = {
        1: 22460,
        2: 32970,
        3: 39650,
        4: 46340,
        5: 53030,
    }
    
    # Sélectionner le bon barème
    thresholds = income_thresholds_idf if zone == "ile_de_france" else income_thresholds_province
    
    # Ajustement pour plus de 5 occupants
    if occupants > 5:
        base_threshold = thresholds[5]
        extra_per_person = 6670 if zone == "ile_de_france" else 4770
        threshold = base_threshold + (occupants - 5) * extra_per_person
    else:
        threshold = thresholds.get(occupants, thresholds[5])
    
    # Vérifier si le revenu est inférieur au seuil
    return annual_income <= threshold


# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Eco Energy System API"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks


# Eligibility endpoints
@api_router.post("/eligibility", response_model=EligibilityRequest)
async def create_eligibility_request(input: EligibilityRequestCreate):
    """Créer une demande de vérification d'éligibilité"""
    request_dict = input.model_dump()
    
    # Vérifier l'éligibilité
    is_eligible = check_eligibility(
        annual_income=input.annual_income,
        occupants=input.occupants,
        zone=input.zone,
        housing_type=input.housing_type,
        ownership_status=input.ownership_status,
        construction_year=input.construction_year
    )
    
    request_obj = EligibilityRequest(**request_dict, is_eligible=is_eligible)
    
    doc = request_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.eligibility_requests.insert_one(doc)
    
    # Send email notification to admin
    if resend.api_key and resend.api_key != 're_your_api_key_here':
        try:
            html_content = f"""
            <html>
            <head>
                <style>
                    body {{ font-family: Arial, sans-serif; line-height: 1.6; color: #333; }}
                    .container {{ max-width: 600px; margin: 0 auto; padding: 20px; }}
                    .header {{ background-color: #166534; color: white; padding: 20px; text-align: center; }}
                    .content {{ background-color: #f9f9f9; padding: 20px; }}
                    .eligibility {{ background-color: {'#10B981' if is_eligible else '#F59E0B'}; color: white; padding: 10px; text-align: center; font-size: 18px; font-weight: bold; margin: 20px 0; }}
                    .info {{ margin: 10px 0; }}
                    .label {{ font-weight: bold; color: #166534; }}
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1>Nouvelle Demande d'Éligibilité</h1>
                    </div>
                    <div class="content">
                        <div class="eligibility">
                            {'✓ CLIENT ÉLIGIBLE' if is_eligible else '⚠ ÉLIGIBILITÉ PARTIELLE'}
                        </div>
                        
                        <h2>Informations du client</h2>
                        <div class="info"><span class="label">Nom:</span> {input.first_name} {input.last_name}</div>
                        <div class="info"><span class="label">Email:</span> {input.email}</div>
                        <div class="info"><span class="label">Téléphone:</span> {input.phone}</div>
                        <div class="info"><span class="label">Code postal:</span> {input.postal_code}</div>
                        
                        <h2>Informations du logement</h2>
                        <div class="info"><span class="label">Type:</span> {input.housing_type.capitalize()}</div>
                        <div class="info"><span class="label">Statut:</span> {input.ownership_status.capitalize()}</div>
                        <div class="info"><span class="label">Surface:</span> {input.surface} m²</div>
                        <div class="info"><span class="label">Zone:</span> {input.zone.replace('_', ' ').title()}</div>
                        {'<div class="info"><span class="label">Année de construction:</span> ' + str(input.construction_year) + '</div>' if input.construction_year else ''}
                        
                        <h2>Informations du foyer</h2>
                        <div class="info"><span class="label">Revenu fiscal annuel:</span> {input.annual_income}€</div>
                        <div class="info"><span class="label">Nombre d'occupants:</span> {input.occupants}</div>
                        
                        <div style="margin-top: 30px; padding: 15px; background-color: #fff3cd; border-left: 4px solid #F59E0B;">
                            <strong>Action requise:</strong> Contactez ce client en moins de 24h pour planifier la visite technique.
                        </div>
                    </div>
                </div>
            </body>
            </html>
            """
            
            params = {
                "from": SENDER_EMAIL,
                "to": [ADMIN_EMAIL],
                "subject": f"Nouvelle demande d'éligibilité - {input.first_name} {input.last_name}",
                "html": html_content
            }
            
            await asyncio.to_thread(resend.Emails.send, params)
            logger.info(f"✅ Email notification sent successfully to {ADMIN_EMAIL} for eligibility request {request_obj.id}")
        except Exception as e:
            logger.error(f"❌ Failed to send email notification: {str(e)}")
    else:
        logger.warning("⚠️ Email notification skipped - Resend API key not configured. Configure it in /app/backend/.env")
        logger.info(f"📧 Would have sent email to: {ADMIN_EMAIL}")
        logger.info(f"📋 Client: {input.first_name} {input.last_name} ({input.email})")
        logger.info(f"✓ Éligible: {'OUI' if is_eligible else 'NON'}")
    
    return request_obj

@api_router.get("/eligibility", response_model=List[EligibilityRequest])
async def get_eligibility_requests():
    """Récupérer toutes les demandes d'éligibilité"""
    requests = await db.eligibility_requests.find({}, {"_id": 0}).to_list(1000)
    
    for req in requests:
        if isinstance(req['timestamp'], str):
            req['timestamp'] = datetime.fromisoformat(req['timestamp'])
    
    return requests


# Contact endpoints
@api_router.post("/contact", response_model=ContactRequest)
async def create_contact_request(input: ContactRequestCreate):
    """Créer une demande de contact / devis (envoie un email à l'admin)."""
    contact_dict = input.model_dump()
    contact_obj = ContactRequest(**contact_dict)

    doc = contact_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()

    _ = await db.contact_requests.insert_one(doc)

    # Send email notification to admin (devis / contact)
    if resend.api_key and resend.api_key != 're_your_api_key_here':
        try:
            isolation_label_map = {
                "deroule": "Isolation par Déroulé (URSA SOUFL'R ROLL 280 • ACERMI 03/058/087)",
                "soufflage": "Isolation par Soufflage (URSA SOUFL'R 47 • ACERMI 14/D/58/950)",
                "indecis": "Je ne sais pas encore (conseil par notre équipe)",
            }
            isolation_display = isolation_label_map.get(input.isolation_type or "", input.isolation_type or "Non précisé")

            address_block = f'<div class="info"><span class="label">Adresse / Code postal:</span> {input.address}</div>' if input.address else ""
            message_block = f'<div style="margin: 20px 0; padding: 16px; background-color: white; border-left: 4px solid #166534; border-radius: 4px;"><strong>Message:</strong><br/><span style="white-space: pre-wrap;">{input.message}</span></div>' if input.message else ""

            subject_prefix = "Nouvelle demande de devis" if (input.address or input.isolation_type) else "Nouvelle demande de contact"

            html_content = f"""
            <html>
            <head>
                <style>
                    body {{ font-family: Arial, sans-serif; line-height: 1.6; color: #333; }}
                    .container {{ max-width: 600px; margin: 0 auto; padding: 20px; }}
                    .header {{ background-color: #166534; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }}
                    .content {{ background-color: #f9f9f9; padding: 20px; border-radius: 0 0 8px 8px; }}
                    .info {{ margin: 10px 0; }}
                    .label {{ font-weight: bold; color: #166534; }}
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1>{subject_prefix}</h1>
                    </div>
                    <div class="content">
                        <h2>Informations du client</h2>
                        <div class="info"><span class="label">Nom:</span> {input.name}</div>
                        <div class="info"><span class="label">Email:</span> {input.email}</div>
                        <div class="info"><span class="label">Téléphone:</span> {input.phone}</div>
                        {address_block}
                        <div class="info"><span class="label">Type d'isolation souhaité:</span> {isolation_display}</div>
                        {message_block}
                        <div style="margin-top: 24px; padding: 16px; background-color: #fff3cd; border-left: 4px solid #F59E0B; border-radius: 4px;">
                            <strong>Action requise:</strong> Recontactez ce client en moins de 24h.
                        </div>
                    </div>
                </div>
            </body>
            </html>
            """

            params = {
                "from": SENDER_EMAIL,
                "to": [ADMIN_EMAIL],
                "subject": f"{subject_prefix} - {input.name}",
                "html": html_content,
            }

            await asyncio.to_thread(resend.Emails.send, params)
            logger.info(f"✅ Contact/devis email sent for {input.email}")
        except Exception as e:
            logger.error(f"❌ Failed to send contact/devis email: {e}")
    else:
        logger.warning("⚠️ Contact email skipped - Resend API key not configured.")

    return contact_obj

@api_router.get("/contact", response_model=List[ContactRequest])
async def get_contact_requests():
    """Récupérer toutes les demandes de contact"""
    contacts = await db.contact_requests.find({}, {"_id": 0}).to_list(1000)
    
    for contact in contacts:
        if isinstance(contact['timestamp'], str):
            contact['timestamp'] = datetime.fromisoformat(contact['timestamp'])
    
    return contacts


# Review endpoints
@api_router.post("/reviews", response_model=Review)
async def create_review(
    name: str = Form(...),
    city: str = Form(...),
    review: str = Form(...),
    rating: int = Form(5),
    image: Optional[UploadFile] = File(None),
):
    """Soumettre un avis client (avec image optionnelle). L'avis est mis en statut 'pending' et l'admin reçoit un email pour modération."""
    if rating < 1 or rating > 5:
        raise HTTPException(status_code=400, detail="Rating must be between 1 and 5")

    image_path: Optional[str] = None
    image_content_type: Optional[str] = None
    image_bytes: Optional[bytes] = None

    if image is not None and image.filename:
        # Validate content type
        content_type = (image.content_type or "").lower()
        if not content_type.startswith("image/"):
            raise HTTPException(status_code=400, detail="Le fichier doit être une image")

        image_bytes = await image.read()
        # 10MB limit
        if len(image_bytes) > 10 * 1024 * 1024:
            raise HTTPException(status_code=400, detail="Image trop volumineuse (max 10MB)")

        ext = "bin"
        if "." in image.filename:
            ext = image.filename.rsplit(".", 1)[-1].lower()
        if ext not in MIME_TYPES:
            ext = "jpg"

        path = f"{APP_NAME}/reviews/{uuid.uuid4()}.{ext}"
        try:
            result = put_object(path, image_bytes, content_type or MIME_TYPES.get(ext, "image/jpeg"))
            image_path = result["path"]
            image_content_type = content_type or MIME_TYPES.get(ext, "image/jpeg")
        except Exception as e:
            logger.error(f"Failed to upload review image: {e}")
            raise HTTPException(status_code=500, detail="Échec de l'upload de l'image")

    review_obj = Review(
        name=name,
        city=city,
        review=review,
        rating=rating,
        image_path=image_path,
        status="pending",
    )

    doc = review_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    if image_content_type:
        doc['image_content_type'] = image_content_type

    await db.reviews.insert_one(doc)

    # Build public image URL for moderation email
    backend_public_url = os.environ.get("PUBLIC_BACKEND_URL", "")
    image_url_for_email = None
    if image_path and backend_public_url:
        image_url_for_email = f"{backend_public_url.rstrip('/')}/api/reviews/{review_obj.id}/image"

    # Send moderation email
    if resend.api_key and resend.api_key != 're_your_api_key_here':
        try:
            import html as html_lib
            safe_name, safe_city, safe_review = html_lib.escape(name), html_lib.escape(city), html_lib.escape(review)
            star_str = "★" * rating + "☆" * (5 - rating)
            image_block = ""
            if image_url_for_email:
                image_block = f'<div style="margin: 20px 0;"><strong>Photo jointe:</strong><br/><img src="{image_url_for_email}" alt="Photo travaux" style="max-width: 100%; border-radius: 8px; margin-top: 10px;" /></div>'
            elif image_path:
                image_block = '<div style="margin: 20px 0; color: #92400e;"><strong>📎 Photo jointe (voir pièce jointe ci-dessous)</strong></div>'

            html_content = f"""
            <html>
            <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
                <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
                    <div style="background-color: #166534; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
                        <h1 style="margin: 0;">Nouvel avis client à modérer</h1>
                    </div>
                    <div style="background-color: #f9f9f9; padding: 24px; border-radius: 0 0 8px 8px;">
                        <p><strong>Nom:</strong> {name}</p>
                        <p><strong>Ville:</strong> {city}</p>
                        <p><strong>Note:</strong> <span style="color: #f59e0b; font-size: 18px;">{star_str}</span> ({rating}/5)</p>
                        <div style="margin: 20px 0; padding: 16px; background-color: white; border-left: 4px solid #166534; border-radius: 4px;">
                            <p style="white-space: pre-wrap; margin: 0;">{review}</p>
                        </div>
                        {image_block}
                        <div style="margin-top: 24px; padding: 16px; background-color: #fff3cd; border-left: 4px solid #F59E0B; border-radius: 4px;">
                            <strong>Action requise:</strong> Cet avis est en attente de modération.<br/>
                            ID: {review_obj.id}
                        </div>
                    </div>
                </div>
            </body>
            </html>
            """

            params = {
                "from": SENDER_EMAIL,
                "to": [ADMIN_EMAIL],
                "subject": f"Nouvel avis à modérer - {name} ({city}) - {rating}/5",
                "html": html_content,
            }

            # Attach image directly if we have bytes (works even without PUBLIC_BACKEND_URL)
            if image_bytes:
                ext = image_path.rsplit(".", 1)[-1] if image_path else "jpg"
                params["attachments"] = [{
                    "filename": f"avis-{review_obj.id[:8]}.{ext}",
                    "content": list(image_bytes),
                }]

            await asyncio.to_thread(resend.Emails.send, params)
            logger.info(f"✅ Review moderation email sent for review {review_obj.id}")
        except Exception as e:
            logger.error(f"❌ Failed to send review moderation email: {e}")
    else:
        logger.warning("⚠️ Review moderation email skipped - Resend API key not configured.")

    return review_obj


@api_router.get("/reviews", response_model=List[Review])
async def get_reviews(status: Optional[str] = "approved"):
    """Récupérer les avis. Par défaut, seuls les avis approuvés sont retournés."""
    query = {}
    if status:
        query["status"] = status
    reviews = await db.reviews.find(query, {"_id": 0}).sort("timestamp", -1).to_list(200)

    for r in reviews:
        if isinstance(r.get('timestamp'), str):
            r['timestamp'] = datetime.fromisoformat(r['timestamp'])
    return reviews


@api_router.get("/reviews/{review_id}/image")
async def get_review_image(review_id: str):
    """Servir l'image d'un avis (utilisé dans les emails de modération et sur le site)."""
    record = await db.reviews.find_one({"id": review_id}, {"_id": 0})
    if not record or not record.get("image_path"):
        raise HTTPException(status_code=404, detail="Image non trouvée")
    try:
        data, content_type = get_object(record["image_path"])
    except Exception as e:
        logger.error(f"Failed to fetch image {record['image_path']}: {e}")
        raise HTTPException(status_code=500, detail="Erreur lors de la récupération de l'image")
    stored_ct = record.get("image_content_type") or content_type
    return Response(content=data, media_type=stored_ct)


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()


@app.on_event("startup")
async def startup_event():
    """Initialize object storage at startup."""
    try:
        key = init_storage()
        if key:
            logger.info("✅ Object storage initialized successfully")
        else:
            logger.warning("⚠️ Object storage init skipped - EMERGENT_LLM_KEY not configured")
    except Exception as e:
        logger.error(f"❌ Object storage init failed at startup: {e}")