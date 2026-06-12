# RecetteBox

RecetteBox est une application mobile de recettes construite avec Expo, React Native, React Navigation et Redux Toolkit. Le projet consomme TheMealDB pour rechercher des recettes, afficher leur détail et gérer des favoris persistés.

## Lancement

Prérequis : Node.js, npm et Expo Go sur un téléphone ou un simulateur.

```bash
npm install
npm start
```

Raccourcis utiles :
- `npm run android` pour lancer sur Android
- `npm run ios` pour lancer sur iOS
- `npm run web` pour tester dans le navigateur

## Fait

- Recherche de recettes via l'API TheMealDB
- Liste `FlatList` avec composant réutilisable `RecipeCard`
- Écran détail avec image, ingrédients et instructions
- Navigation entre Accueil et Détail
- Store Redux Toolkit pour les favoris
- Favoris persistés avec `redux-persist` + `AsyncStorage`
- Écran Favoris avec états loading / erreur / vide
- Onglet Panier avec ajout, suppression, modification de quantité et validation

## Pas fait / à finir

- Pas de backend de commande pour le panier : la validation vide simplement le panier local
- Pas encore de filtrage par catégorie
- Pas encore de bouton “recette au hasard”
- Pas de vrai cache Redux pour les recherches
- Pas de thème sombre dédié au-delà des couleurs de base du projet

## Difficultés rencontrées

- Le panier ne se rechargeait pas correctement au changement d’onglet : il fallait relire `AsyncStorage` au montage de l’écran
- La persistance Redux déclenchait un warning de sérialisation avec `redux-persist`, corrigé via l’exception des actions persist
- L’API TheMealDB renvoie des champs dynamiques pour les ingrédients, ce qui demande un mapping manuel dans l’écran détail
- L’écran Favoris devait gérer proprement les cas vide, chargement et données invalides pour coller au cahier des charges

## Structure

- `app/` : écrans Expo Router
- `api/` : accès API TheMealDB et panier local
- `components/` : composants UI réutilisables
- `store/` : Redux Toolkit
- `hooks/` : hooks réutilisables

## Remarque

L’application est pensée pour évoluer par étapes. Les bases demandées par le TP sont en place, et la structure permet d’ajouter facilement les bonus si besoin.

