from fastapi import FastAPI, APIRouter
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
    message: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactRequestCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    message: str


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
        logger.warning(f"⚠️ Email notification skipped - Resend API key not configured. Configure it in /app/backend/.env")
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
    """Créer une demande de contact"""
    contact_dict = input.model_dump()
    contact_obj = ContactRequest(**contact_dict)
    
    doc = contact_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.contact_requests.insert_one(doc)
    return contact_obj

@api_router.get("/contact", response_model=List[ContactRequest])
async def get_contact_requests():
    """Récupérer toutes les demandes de contact"""
    contacts = await db.contact_requests.find({}, {"_id": 0}).to_list(1000)
    
    for contact in contacts:
        if isinstance(contact['timestamp'], str):
            contact['timestamp'] = datetime.fromisoformat(contact['timestamp'])
    
    return contacts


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