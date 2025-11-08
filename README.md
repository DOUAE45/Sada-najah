# 🏫 Application de Gestion des Paiements Scolaires

Application web moderne pour gérer les paiements mensuels des élèves d'une école.

## ✨ Fonctionnalités

- ✅ **Gestion des élèves** : Ajouter, modifier et supprimer des élèves
- ✅ **Gestion des paiements** : Suivi des paiements mensuels (septembre à juin)
- ✅ **Contacts parents** : Stockage des numéros WhatsApp des parents
- ✅ **Calcul automatique** : Calcul automatique des totaux par élève et global
- ✅ **Messages WhatsApp** : Envoi automatique de rappels aux parents via WhatsApp
- ✅ **Interface moderne** : Design responsive et intuitif

## 🚀 Installation

1. Installer les dépendances :
```bash
npm install
```

2. Lancer l'application en mode développement :
```bash
npm run dev
```

3. Ouvrir votre navigateur à l'adresse indiquée (généralement http://localhost:5173)

## 📱 Utilisation

### Ajouter un élève
1. Cliquez sur le bouton "Ajouter un élève"
2. Remplissez les informations :
   - Nom de l'élève (obligatoire)
   - Classe (obligatoire)
   - Nom du parent
   - Téléphone WhatsApp (format: +33 ou 0 suivi du numéro)
   - Montant mensuel (en DH)

### Gérer les paiements
1. Cliquez sur "Gérer les paiements" pour un élève
2. Sélectionnez un mois
3. Entrez le montant payé (en DH)
4. Cliquez sur "Enregistrer"

### Envoyer des rappels
- **Rappel automatique** : Cliquez sur l'icône de cloche pour envoyer un rappel pour tous les mois non payés
- **Rappel par mois** : Dans la modal de paiements, cliquez sur "Rappel" pour un mois spécifique

## 💾 Stockage des données

Les données sont stockées localement dans le navigateur (localStorage). Elles persistent même après la fermeture de l'application.

## 📅 Mois scolaires

L'application gère les 10 mois de l'année scolaire :
- Septembre
- Octobre
- Novembre
- Décembre
- Janvier
- Février
- Mars
- Avril
- Mai
- Juin

## 🔧 Technologies utilisées

- React 18
- Vite
- Lucide React (icônes)
- CSS moderne avec gradients

## 📝 Notes

- Les numéros de téléphone doivent être au format international (ex: +33612345678) pour fonctionner avec WhatsApp
- Les données sont stockées localement dans votre navigateur
- Pour une utilisation en production, considérez l'ajout d'un backend et d'une base de données

