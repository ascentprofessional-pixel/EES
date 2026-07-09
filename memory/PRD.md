# Eco Energy System – PRD

## Problem Statement
Marketing/lead generation website for **Eco Energy System**, a French home-insulation company. Business now communicates "Votre isolation prise en charge jusqu'à 100%" (max financial aid, no more "1 euro" messaging). Site must convert visitors into eligibility leads with a fast (<24h) follow-up promise.

## Stack
- Frontend: React + TailwindCSS + shadcn/ui
- Backend: FastAPI + MongoDB (Motor)
- Email: Resend
- Storage: Emergent Object Storage

## Core Features (Implemented)
- Hero: "jusqu'à 100%", offre limitée 2026, response time "moins de 24h", note **4,8/5 — 927 avis vérifiés**, logos officiels RGE/Qualibat/MaPrimeRénov'/ACERMI
- Multi-step eligibility form (`/api/eligibility`) with H1 zone bypass: all H1 postal codes → max eligibility regardless of income
- Devis modal with specific URSA insulation references + ACERMI numbers — **now sends Resend email to admin**
- Section **"Travaux 100% financés"** detailing MaPrimeRénov' + CEE with official links (maprimerenov.gouv.fr, ecologie.gouv.fr, france-renov.gouv.fr) and a 0€ reste-à-charge breakdown card
- Enhanced **"Valorisation Immobilière — Cap 2030"** with +19% valeur immobilière highlight + official Loi Climat & Résilience timeline (2025/2028/2034 interdictions location DPE G/F/E)
- **Reviews System (927 total)**:
  - Homepage: 3 main reviews with 6 before/after photos (CHEHLAFI, ORCHEL, SABAS)
  - Dedicated `/avis` page with all 927 reviews (3 real + 924 mock generated)
  - Pagination (12 per page), sorting (relevant/recent/best/worst)
  - Default sort: "Plus pertinents" (reviews with photos first)
  - Lightbox for photo enlargement
- Reviews submission modal with optional image upload → stored in object storage → moderation email to admin
- Certifications block with real official logos (RGE, Qualibat, MaPrimeRénov', ACERMI)
- Footer: full contact (3 Av. Marx Dormoy, 93140 Bondy) + legal mention "Société SAS · 2012 — SIREN 789 286 234"
- FAQ (no brand mentions, no "1 euro")
- WhatsApp popup + mobile drawer menu

## Backend Endpoints
- `GET  /api/` – health
- `POST /api/eligibility` – create eligibility lead (auto-sends Resend email)
- `GET  /api/eligibility` – list eligibility requests
- `POST /api/contact` – contact/devis request (now **sends Resend email**, accepts `address`/`isolation_type`/`message` as optional)
- `GET  /api/contact` – list contact requests
- `POST /api/reviews` (multipart/form-data) – submit review with optional image; saved `pending`, moderation email with image attachment
- `GET  /api/reviews?status=approved` – list moderated reviews
- `GET  /api/reviews/{id}/image` – serve review image from Emergent Object Storage

## Data Models
- `eligibility_requests`: housing_type, ownership_status, construction_year (opt), surface, postal_code, heating_type (opt), zone, annual_income, occupants, first_name, last_name, email, phone, is_eligible, timestamp
- `contact_requests`: name, email, phone, message (opt), address (opt), isolation_type (opt), timestamp
- `reviews`: id, name, city, review, rating (1-5), image_path (object storage), image_content_type, status, timestamp

## 3rd Party Integrations
- Resend (email) – key in `backend/.env` `RESEND_API_KEY`
- Emergent Object Storage – key `EMERGENT_LLM_KEY`, app prefix `ecoenergy/reviews/...`

## Recently Completed (2026-07-09)
- **BUG FIX**: Review images not displaying (CSS flexbox collapse to 0px) → Fixed with aspect-square container + absolute positioning
- **NEW**: Dedicated `/avis` page with 927 reviews (3 main + 924 mock)
- **REFACTOR**: MAIN_REVIEWS extracted to shared `src/data/reviews.js` (DRY)
- **IMPROVEMENT**: Default sort on /avis changed to "relevant" so reviews with photos appear first

## Previously Completed (2026-05)
- `/api/contact` was never sending an email + schema rejected devis fields → 422 silent failure. Now schema is permissive and a properly formatted email is sent to ADMIN_EMAIL for every devis/contact submission.
- Hero rating "4,8/5 — 927 avis vérifiés" with golden stars
- Replaced all generic icon-based trust badges with real official certification logos (RGE, Qualibat, MaPrimeRénov', ACERMI) — in hero AND certifications section
- New "Travaux 100% financés" section with MaPrimeRénov'/CEE breakdown and 0€ reste-à-charge visual
- Enriched Valorisation Immobilière section: +19% valeur, Loi Climat & Résilience timeline (2025/2028/2034)
- Footer: added postal address (3 Av. Marx Dormoy, 93140 Bondy) and SIREN legal mention
- CHEHLAFI A. review now displays 2 before/after attic photos (clickable → lightbox)
- Backend image upload for reviews via Emergent Object Storage
- Reviews now persisted with `pending` status + moderation email (with image attachment)

## Backlog / Next Possible Steps
- `PATCH /api/reviews/{id}` + lightweight admin route (`/admin/reviews`) to approve/reject pending reviews
- Replace hardcoded mock reviews with dynamic `GET /api/reviews?status=approved` once moderation flow is exercised
- Replace `alert()` in AddReviewModal with sonner toast
- Honeypot/rate-limit on `/api/reviews` and `/api/contact` (public endpoints)
- Replace generated AI badge images with vector SVG versions if the user obtains the official press-kit logos

## User Preferences / Hard Rules
- Language: French (UI + admin emails)
- Response time advertised: **moins de 24h** (never 48h)
- No mention of "1 euro" or "0 euro" anywhere
- ACERMI badge must be **green**, in header AND footer
- H1 zone: any postal code in H1 → "Éligibilité Maximale" regardless of income
- Contact address: 3 Av. Marx Dormoy, 93140 Bondy
- Legal mention: Société SAS · 2012 — SIREN 789 286 234
- Total reviews displayed: **927** (3 main with photos + 924 mock)

## Session Juin 2026 — Refonte page /avis
- Résumé des notes façon Google : moyenne 4,8 + barres de répartition 5→1 étoiles (798/92/19/9/9) — data-testid="rating-summary"
- Tri professionnel via shadcn Select (icône ArrowUpDown) : pertinents / récents / notes élevées / notes basses
- Avis 4★ mis en avant (GARNIER T., Créteil) : "mauvais matériel... planchers bas offerts en bonus" — export FEATURED_REVIEW dans src/data/reviews.js
- Génération des 923 avis fictifs déterministe (PRNG mulberry32) : noms uniques français + arabes uniquement (MULLER etc. retirés), ~130 commentaires variés (ponctuation mixte, quelques-uns sans accents), ~16% d'avis sans texte (étoiles seules)
- Distribution notes : 798×5★, 92×4★, 19×3★, 9×2★, 9×1★ = 927, moyenne 4,8
- Boutons ajoutés sous la grille : "Mettre mon avis" (ouvre AddReviewModal) + "Retour à l'accueil"
- Footer /avis : logo coloré sur pastille blanche (suppression brightness-0 invert)
- Photos avis : vérifiées fonctionnelles (URLs 200, visibles en preview)

## Session Juin 2026 (suite) — Corrections page /avis (testé 27/27 ✅ iteration_4.json)
- Scroll en haut à l'ouverture de /avis (useEffect scrollTo)
- Zéro doublon de texte : ~215 commentaires uniques consommés une seule fois (files pop), le reste des avis = étoiles seules (nom collé aux étoiles, sans grand vide)
- Filtre par étoiles : chips Tous/5/4/3/2/1 + barres du graphique cliquables (data-testid star-filter-*, rating-bar-*)
- Dates cohérentes : avis 1-2★ = 2020-2022, 3★ = 2020-2023, 4-5★ = 45% en 2026 (janv-juin, jamais après mi-juin), commentaires saisonniers contraints aux bons mois (hiver/été/fêtes)
- Logo footer transparent : prop textColor sur Logo.js (texte blanc, icône colorée) sur /avis ET accueil
- AddReviewModal se ferme avec Échap
- Seed PRNG : 20260614

## Session Juin 2026 (suite 2) — Avis clients temps réel + réponses entreprise (testé 100% iteration_5.json)
- Avis soumis via "Mettre mon avis" affichés IMMÉDIATEMENT en 1ère position sur /avis avec badge ambre "En attente de vérification" (pas "Avis vérifié")
- Disclaimer dans le modal : "affiché immédiatement, puis vérifié par notre équipe afin de confirmer que vous êtes bien client"
- Réponses "Réponse d'Eco Energy System" : excuses contextuelles sur TOUS les avis 1-3★ avec texte (paires {t, r} dans COMMENTS_3/COMMENTS_LOW), remerciements sur les 3 avis photos + avis GARNIER T. (reply dans data/reviews.js)
- fetchUserReviews() : GET /api/reviews?status= (tous sauf rejected), refetch après soumission (prop onSubmitted)
- Sécurité : échappement HTML (html.escape) dans l'email de modération Resend
- Collection MongoDB reviews nettoyée des données de test
