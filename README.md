# FloraDesk - Gestion de Pépinière & Météo Agricole

## 📝 Description du projet
FloraDesk est une application web Front-End 100% Vanilla JS (sans framework) conçue pour digitaliser la gestion quotidienne d'une pépinière. Elle permet de gérer l'inventaire des plantes (CRUD complet), de suivre les indicateurs clés (KPIs), et de consulter la météo en temps réel selon la ville de la ferme pour adapter l'arrosage.

## ✨ Fonctionnalités
- **Tableau de bord dynamique** : Calcul en temps réel du nombre de références, de la quantité totale et de la valeur financière du stock.
- **Gestion de l'inventaire (CRUD)** : 
  - Affichage sous forme de grille responsive.
  - Ajout et modification via un formulaire avec validation Regex en temps réel.
  - Suppression sécurisée avec confirmation.
- **Alerte Stock Critique** : Badge visuel automatique pour les plantes avec une quantité ≤ 5.
- **Widget Météo** : Intégration de l'API Open-Meteo (Geocoding + Forecast) pour afficher la température, le vent, les précipitations et un conseil d'arrosage selon la ville choisie.
- **Recherche, Filtre et Tri** : Recherche dynamique par nom, filtrage par catégorie et tri multi-critères (nom, prix, stock).
- **Gestion des états UI** : Loaders, messages d'erreur clairs et "Empty States".
- **Persistance (Bonus)** : Sauvegarde de l'inventaire et de la dernière ville dans le `localStorage`.

## 🛠️ Technologies utilisées
- **HTML5** (Sémantique et accessible)
- **CSS3 / Tailwind CSS** (Responsive Design)
- **JavaScript Vanilla (ES6+)** 
- **API Open-Meteo** (Sans clé API)
- **Git & GitHub** (Workflow avec branches)

## 🚀 Instructions de lancement
1. Cloner le dépôt :
   ```bash
   git clone git@github.com:Mous-ab/FloraDesk.git
   
https://github.com/Mous-ab/FloraDesk
https://moussabdjibrine.atlassian.net/jira/software/projects/FLOR/boards/35?sprintStarted=true&filter=&groupBy=none

Auteur: Mous-ab Mahamat Djibrine

### 2. La suite des opérations

Oui, vous pouvez commencer. Voici la marche à suivre exacte pour ne pas me perdre :

**Étape 1 : Push du README sur `develop`**
Puisque je suis sur la branche `develop` dans mon terminal :
```bash
# 1. Créer le fichier README.md dans VS Code et coller le contenu ci-dessus.
# 2. Ajouter le fichier à Git
git add README.md

# 3. Faire un commit conventionnel
git commit -m "docs: add initial README"

# 4. Pousser sur GitHub
git push origin develop