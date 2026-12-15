# Front-end — maquettes interactives

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, next-intl.
Les données sont fictives (`src/lib/data/`) : aucune base de données, aucune vraie authentification.

## Lancer

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # version de production
```

## Où trouver quoi

| Besoin | Fichier |
|---|---|
| Nom, ville, coordonnées de l’école | `src/lib/ecole.ts` |
| Couleurs, polices, focus | `src/styles/globals.css` |
| Textes du site public (FR / EN) | `messages/fr.json`, `messages/en.json` |
| Filières, concours, frais, FAQ, actualités | `src/lib/data/` |
| Composants de base (boutons, champs, statuts) | `src/components/ui/` |
| Gabarits (en-tête, pied de page, espaces connectés) | `src/components/layout/`, `src/components/espaces/` |
| Écrans interactifs | `src/components/features/` |

## Pages

- **Vitrine bilingue** : `/fr`, `/en` — présentation, filières, concours, frais, FAQ, contact, actualités, recherche, connexion.
- **Espaces connectés (français)** : `/etudiant`, `/enseignant`, `/administration`, `/reseau` — accessibles par les boutons « Entrer comme » de la page de connexion.
- **Guide des états** : `/etats-interface` — chargement, liste vide, erreur, hors connexion.
