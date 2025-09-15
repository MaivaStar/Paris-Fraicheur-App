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
  - Persistance de la sélection dans le `localStorage`  

- **Filtres généraux** :  
  - Arrondissement  
  - Recherche textuelle  
  - Proche de ma position (géolocalisation avec calcul de distance type haversine)  
  - Persistés dans le `localStorage`  

- **Filtres spécifiques** :  
  - Fontaines : disponibilité, type de fontaine  
  - Équipements : type, gratuit/payant  
  - Espaces verts : type d’espace, ouvert/fermé  

- **Résultats sous forme de cartes** :  
  - Affichage lisible et responsive avec informations essentielles (adresse, type, état)  

- **Pagination** :  
  - Choix du nombre d’éléments par page (5, 10, 20, 50)  
  - Navigation entre les pages  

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