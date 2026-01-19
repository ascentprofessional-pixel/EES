# ECO ENERGY SYSTEM - GUIDE COMPLET

## 📥 TÉLÉCHARGEMENT DU LOGO

### Comment télécharger le logo en haute qualité :

**MÉTHODE 1 : Via le site web (RECOMMANDÉ)**
1. Ouvrez votre navigateur
2. Allez sur : http://localhost:3000/logo-download
   (ou en production : https://votre-domaine.com/logo-download)
3. Cliquez sur :
   - "Télécharger PNG (Haute Qualité)" pour une image 2400x1120px
   - "Télécharger SVG (Vectoriel)" pour un format redimensionnable

**Format PNG** : Idéal pour web, réseaux sociaux, présentations
**Format SVG** : Idéal pour impression, grands formats, modification

---

## 📧 NOTIFICATIONS EMAIL

### État actuel :
Les notifications email sont CONFIGURÉES mais pas encore ACTIVÉES car vous devez ajouter votre clé API Resend.

### Comment les demandes sont gérées actuellement :
✅ Toutes les demandes d'éligibilité sont ENREGISTRÉES dans la base de données MongoDB
✅ Vous pouvez les consulter via l'API : GET /api/eligibility
✅ Les logs backend indiquent quand une demande est créée

### Comment activer les vraies notifications email :

**ÉTAPE 1 : Obtenir une clé API Resend (GRATUIT)**
1. Allez sur https://resend.com
2. Créez un compte gratuit
3. Obtenez votre clé API (commence par "re_...")

**ÉTAPE 2 : Configurer la clé dans votre projet**
1. Ouvrez le fichier : /app/backend/.env
2. Remplacez la ligne :
   RESEND_API_KEY="re_your_api_key_here"
   par
   RESEND_API_KEY="votre_vraie_clé_API"

3. Redémarrez le backend :
   sudo supervisorctl restart backend

**ÉTAPE 3 : Tester**
Remplissez un formulaire d'éligibilité sur votre site
→ Vous recevrez un email à : aboley.apple@gmail.com

### Format de l'email de notification :
L'email contient :
- Statut d'éligibilité (✓ CLIENT ÉLIGIBLE ou ⚠ ÉLIGIBILITÉ PARTIELLE)
- Toutes les informations du client (nom, email, téléphone, code postal)
- Informations du logement (type, surface, zone)
- Informations du foyer (revenus, occupants)
- Action requise : "Contactez ce client sous 48h"

---

## 📊 CONSULTER LES DEMANDES

### Via l'API :
```bash
# Récupérer toutes les demandes d'éligibilité
curl http://localhost:3000/api/eligibility

# Récupérer toutes les demandes de contact
curl http://localhost:3000/api/contact
```

### Via MongoDB :
Les données sont stockées dans la base MongoDB locale :
- Collection : eligibility_requests
- Collection : contact_requests

---

## ✅ RÉCAPITULATIF DES MODIFICATIONS

1. ✅ Photos des avis supprimées
2. ✅ "Avis" ajouté dans la navigation (header + footer)
3. ✅ Dates mises à jour (2012 + © 2026)
4. ✅ Page de téléchargement logo : /logo-download
5. ✅ Notifications email configurées (à activer avec clé API)
6. ✅ Email admin : aboley.apple@gmail.com
7. ✅ WhatsApp flottant en bas à droite

---

## 🔧 CONFIGURATION WHATSAPP

Actuellement configuré avec un numéro de test : +33123456789

Pour mettre VOTRE numéro WhatsApp :
1. Ouvrez : /app/frontend/src/App.js
2. Cherchez : https://wa.me/33123456789
3. Remplacez par votre numéro (exemple : https://wa.me/33612345678 pour 06 12 34 56 78)

---

## 🚀 SITE EN PRODUCTION

Votre site est 100% fonctionnel avec :
- Formulaire d'éligibilité multi-étapes
- Calcul automatique d'éligibilité selon barèmes ANAH
- Section témoignages clients
- Section économies avec graphiques
- FAQ complète
- Bouton WhatsApp flottant
- Modal pour ajouter des avis
- Page de téléchargement logo

---

## 📞 SUPPORT

Pour toute question, vérifiez :
- Les logs backend : tail -f /var/log/supervisor/backend.out.log
- Les logs frontend : tail -f /var/log/supervisor/frontend.out.log
- L'état des services : sudo supervisorctl status

Bonne chance avec Eco Energy System ! 🌱⚡
