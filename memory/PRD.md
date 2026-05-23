# Eco Energy System – PRD

## Problem Statement
Marketing/lead generation website for **Eco Energy System**, a French home-insulation company. Business now communicates "Votre isolation prise en charge jusqu'à 100%" (max financial aid, no more "1 euro" messaging). Site must convert visitors into eligibility leads with a fast (<24h) follow-up promise.

## Stack
- Frontend: React + TailwindCSS + shadcn/ui
- Backend: FastAPI + MongoDB (Motor)
- Email: Resend
- Storage: Emergent Object Storage

## Core Features (Implemented)
- Hero + landing copy: "jusqu'à 100%", offre limitée 2026, response time "moins de 24h"
- Multi-step eligibility form (`/api/eligibility`) with H1 zone bypass: all H1 postal codes → max eligibility regardless of income
- Devis modal with specific URSA insulation references (URSA SOUFL'R ROLL 280, URSA SOUFL'R 47) + ACERMI numbers
- Reviews carousel with lightbox (no "avant/après" labels)
- "Ajouter mon avis" modal with: name, city, rating, text, optional photo upload (10MB max, image/*)
- ACERMI Certifié badge (green) – header + footer
- FAQ (no brand mentions, no "1 euro")
- Email notification (Resend) on eligibility request + review moderation

## Backend Endpoints
- `GET  /api/` – health
- `POST /api/eligibility` – create eligibility lead (auto-sends email via Resend)
- `GET  /api/eligibility` – list eligibility requests
- `POST /api/contact` – contact request
- `GET  /api/contact` – list contact requests
- `POST /api/reviews` (multipart/form-data) – submit review with optional image; saved as `status=pending`, moderation email sent to ADMIN_EMAIL with image attached
- `GET  /api/reviews?status=approved` – list moderated reviews (default approved)
- `GET  /api/reviews/{id}/image` – serve review image from Emergent Object Storage

## Data Models
- `eligibility_requests`: housing_type, ownership_status, construction_year (opt), surface, postal_code, heating_type (opt), zone, annual_income, occupants, first_name, last_name, email, phone, is_eligible, timestamp
- `reviews`: id, name, city, review, rating (1-5), image_path (object storage), image_content_type, status (pending|approved|rejected), timestamp

## 3rd Party Integrations
- Resend (email) – key in `backend/.env` `RESEND_API_KEY`
- Emergent Object Storage – key `EMERGENT_LLM_KEY`, app prefix `ecoenergy/reviews/...`

## Recently Completed (2026-05)
- Backend image upload for reviews via Emergent Object Storage (was P1 from previous fork)
- Wired AddReviewModal to actually POST to `/api/reviews` (was previously a stubbed `alert()`)
- Reviews now persisted with `pending` status + moderation email (with image attachment) sent to admin
- Public image endpoint `/api/reviews/{id}/image` for use in moderation email and future approved-reviews display

## Backlog / Next Possible Steps (P2)
- Admin dashboard route `/admin/reviews` to approve/reject pending reviews (currently approval requires manual DB update or future PATCH endpoint)
- `PATCH /api/reviews/{id}` (status update) – simple auth-protected
- Replace static reviews in `App.js` with dynamic list from `GET /api/reviews?status=approved` once moderation flow is exercised
- Refactor `App.js` (very large) into section components: Hero, Badges, Testimonials, FAQ, Footer
- Add toast/sonner for review submission success/error (currently `alert()`)
- Honeypot/rate-limit on `/api/reviews` to prevent spam (public endpoint)

## User Preferences / Hard Rules
- Language: French (UI + admin emails)
- Response time advertised: **moins de 24h** (never 48h)
- No mention of "1 euro" or "0 euro" anywhere
- ACERMI badge must be **green**, in header AND footer
- H1 zone: any postal code in H1 → "Éligibilité Maximale" regardless of income
