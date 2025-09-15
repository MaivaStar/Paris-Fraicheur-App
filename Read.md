---
title: " Ilots de fraîcheur – Paris"
output: github_document
---

#  Ilots de fraîcheur – Paris  

Application web permettant de découvrir les **îlots de fraîcheur** à Paris (fontaines, espaces verts et équipements) à partir des données **Open Data Paris**.  

L’objectif est de fournir aux utilisateurs une interface simple et efficace pour explorer ces lieux, avec des filtres personnalisés et un affichage clair des résultats.  

---

## Fonctionnalités  

- **Sélection du dataset** :  
  - Fontaines  
  - Espaces verts   
  - Équipements & activités  

- **Filtres généraux** :  
  - Arrondissement  
  - Recherche textuelle  

- **Filtres spécifiques** :  
  - Fontaines : disponibilité, type  
  - Équipements : type, gratuit/payant  
  - Espaces verts : type, ouvert/fermé  

- **Résultats sous forme de cartes** : affichage lisible et responsive avec infos essentielles (adresse, type, état)  

- **Pagination** : choix du nombre d’éléments par page (5, 10, 20, 50) et navigation entre pages  

- **Gestion des données** :  
  - Données récupérées en direct depuis l’API Open Data Paris  
  - Mise en cache locale (`localStorage`) pendant 1h  
  - Bouton pour forcer le rafraîchissement  

---

##  Limitations actuelles  

Certaines fonctionnalités sont présentes dans l’UI mais pas encore implémentées :   
- **Carte interactive** des résultats  

---


##  Installation  

```bash
# 1. Cloner le dépôt
git clone https://github.com/MaivaStar/Paris-Fraicheur-App.git
cd paris-fraicheur-app

# 2. Installer les dépendances
npm install

# 3. Lancer le projet
npm run dev

# 4.Ouvrir dans le navigateur
http://localhost:5173 

```

## Technologies utilisées

-React.js  (UI et composants)

-Vite  (build et dev server)

-API Open Data Paris 🌍