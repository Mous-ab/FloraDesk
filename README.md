# FloraDesk - Gestion de Pépinière & Météo Agricole

## 📝 Description du projet
FloraDesk est une application web Front-End 100% Vanilla JS (sans framework) conçue pour digitaliser la gestion quotidienne d'une pépinière. Elle permet de gérer l'inventaire des plantes (CRUD complet), de suivre les indicateurs clés (KPIs), et de consulter la météo en temps réel selon la ville de la ferme pour adapter l'arrosage.

## ✨ Fonctionnalités
- **Tableau de bord dynamique** : Calcul en temps réel du nombre de références, de la quantité totale et de la valeur financière du stock.
- **Gestion de l'inventaire (CRUD)** : 
  - Affichage sous forme de grille responsive.
  - Ajout et modification via un formulaire avec validation Regex.
  - Suppression sécurisée avec confirmation.
- **Alerte Stock Critique** : Badge visuel automatique pour les plantes avec une quantité ≤ 5.
- **Recherche, Filtre et Tri** : Recherche dynamique par nom (commun ou scientifique), filtrage par catégorie et tri multi-critères (nom, prix, stock).
- **Widget Météo** : Intégration de l'API Open-Meteo pour afficher la météo actuelle selon la ville choisie.
- **Gestion des états UI** : Loaders, messages d'erreur clairs et "Empty States".

## 🛠️ Technologies utilisées
- **HTML5** (Sémantique et accessible)
- **CSS3 / Tailwind CSS** (Responsive Design)
- **JavaScript Vanilla (ES6+)** (Modules, Fetch API, DOM)
- **API Open-Meteo** (Sans clé API)
- **Git & GitHub** (Workflow avec branches `feature/`, `develop`, `main`)

## 🚀 Instructions de lancement
1. Cloner le dépôt :
   ```bash
   git clone https://github.com/Mous-ab/FloraDesk.git