# Gestion de personnel : application React

Application web en **React** qui affiche, recherche, ajoute et supprime des utilisateurs. Elle illustre les notions de base de React : composants, état (`useState`), effets (`useEffect`) et appels d'API.

## Fonctionnalités

- Chargement de la liste des utilisateurs depuis l'API publique [JSONPlaceholder](https://jsonplaceholder.typicode.com/users)
- Recherche en temps réel par nom
- Ajout d'un utilisateur via un formulaire
- Suppression d'un utilisateur
- Compteur interactif
- Gestion des états de chargement, d'erreur et de liste vide

## Technologies

- React 18
- Vite 5
- JavaScript (JSX) et CSS

## Structure des composants

```
src/
  App.jsx            Composant principal (état et logique)
  main.jsx           Point d'entrée
  components/
    Header/          En-tête de l'application
    SearchBar/       Barre de recherche
    UserForm/        Formulaire d'ajout
    UserCard/        Carte d'un utilisateur
    Counter/         Compteur
```

## Installation

```bash
git clone https://github.com/DJERANEDJIMASNGAR/ReactProjet-Gestions-de-personnels.git
cd ReactProjet-Gestions-de-personnels
npm install
npm run dev
```

L'application est ensuite disponible sur l'adresse indiquée dans le terminal (par défaut `http://localhost:5173`).

## Scripts disponibles

| Commande | Description |
|---|---|
| `npm run dev` | Lance le serveur de développement |
| `npm run build` | Génère la version de production |
| `npm run preview` | Prévisualise la version de production |

## Auteur

**Djimasngar Djerane**, étudiant en 3e année de Développement d'Applications Web et Mobiles, N'Djamena (Tchad).

- GitHub : [DJERANEDJIMASNGAR](https://github.com/DJERANEDJIMASNGAR)
