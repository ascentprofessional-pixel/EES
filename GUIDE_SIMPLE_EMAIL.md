# 📧 COMMENT ACTIVER LES NOTIFICATIONS EMAIL (GUIDE SIMPLE)

## Pourquoi vous ne recevez pas d'emails ?

Actuellement, les demandes d'éligibilité sont bien enregistrées dans votre base de données, MAIS les emails ne sont pas encore envoyés car il manque une "clé" gratuite.

## Comment activer les emails ? (5 minutes)

### ÉTAPE 1 : Créer un compte Resend (GRATUIT)

1. Ouvrez votre navigateur
2. Allez sur : **https://resend.com**
3. Cliquez sur "Sign Up" (S'inscrire) en haut à droite
4. Inscrivez-vous avec votre email : **aboley.apple@gmail.com** (ou un autre)
5. Confirmez votre email

### ÉTAPE 2 : Obtenir votre clé API

1. Une fois connecté sur Resend, allez dans "API Keys" (dans le menu)
2. Cliquez sur "Create API Key" (Créer une clé)
3. Donnez un nom, par exemple : "Eco Energy System"
4. Cliquez sur "Create"
5. **COPIEZ la clé** qui s'affiche (elle commence par "re_...")
   ⚠️ IMPORTANT : Copiez-la bien, elle ne s'affiche qu'une fois !

### ÉTAPE 3 : Mettre la clé dans votre site

**Option A : Si vous avez accès aux fichiers**
1. Ouvrez le fichier : `/app/backend/.env`
2. Cherchez la ligne :
   ```
   RESEND_API_KEY="re_your_api_key_here"
   ```
3. Remplacez `re_your_api_key_here` par votre vraie clé (gardez les guillemets)
   Exemple :
   ```
   RESEND_API_KEY="re_abc123xyz456"
   ```
4. Sauvegardez le fichier
5. Redémarrez le backend avec cette commande :
   ```
   sudo supervisorctl restart backend
   ```

**Option B : Si vous ne pouvez pas modifier les fichiers**
Demandez à votre développeur/hébergeur de :
- Ajouter la variable d'environnement `RESEND_API_KEY` avec votre clé
- Redémarrer le backend

### ÉTAPE 4 : Tester

1. Allez sur votre site
2. Remplissez le formulaire d'éligibilité
3. Soumettez-le
4. Vous devriez recevoir un email à : **aboley.apple@gmail.com** ! ✅

## Que contient l'email ?

L'email que vous recevrez contient :
- ✅ Statut d'éligibilité (Client éligible ou non)
- 👤 Nom et prénom du client
- 📧 Email du client
- 📞 Téléphone du client
- 📍 Code postal
- 🏠 Type de logement et surface
- 💰 Revenus et nombre d'occupants

## C'est vraiment gratuit ?

Oui ! Resend offre **3 000 emails gratuits par mois**. C'est largement suffisant pour commencer.

## Besoin d'aide ?

Si vous avez des difficultés :
1. Vérifiez que vous avez bien copié la clé complète (sans espaces)
2. Vérifiez que les guillemets sont bien présents dans le .env
3. Vérifiez que vous avez bien redémarré le backend

---

## 📥 TÉLÉCHARGER LE LOGO

**PLUS SIMPLE :** Allez en bas de votre site web, cliquez sur "📥 Télécharger le Logo" dans le footer !

Le logo sera téléchargé automatiquement en format SVG (haute qualité, redimensionnable à l'infini).

---

Voilà, c'est tout ! Une fois la clé configurée, vous recevrez automatiquement un email à chaque nouvelle demande d'éligibilité ! 🎉
