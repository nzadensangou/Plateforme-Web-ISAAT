# ISSAT — Institut Supérieur des Sciences Appliquées et de Technologie

Plateforme institutionnelle pour l'ISSAT (Cameroun), construite avec TanStack Start (React 19 + SSR), TanStack Router, TanStack Query, Tailwind CSS v4 et shadcn/ui.

## Description

Ce projet transforme l'ancien prototype « École M Science Pathways » en une plateforme complète pour l'Institut Supérieur des Sciences Appliquées et de Technologie (ISSAT), établissement d'enseignement supérieur au Cameroun.

### Structure du projet

**Site vitrine public (10 pages) :**

- `/` — Accueil avec hero, formations en vedette, actualités, témoignages, CTA
- `/ecole` — Présentation de l'institut (vision, mission, valeurs, approche pédagogique, chiffres clés)
- `/formations` — Catalogue des filières (Data Science, Cybersécurité, IA, Génie Logiciel, etc.)
- `/formations/:slug` — Détail d'une filière (niveaux, enseignements, débouchés, admission)
- `/admissions` — Procédure, calendrier, conditions, FAQ, formulaire de pré-inscription
- `/actualites` — Liste des actualités et événements
- `/actualites/:slug` — Détail d'une actualité/événement
- `/vie-etudiante` — Campus, associations, services, logement, restauration, santé
- `/recherche` — Recherche et innovation (laboratoires, projets, publications, partenariats)
- `/contact` — Coordonnées, formulaire de contact, plan d'accès

**Espace étudiant (authentifié) :**

- `/espace-etudiant` — Page de redirection vers la connexion
- `/connexion` — Page de connexion centralisée avec comptes démo
- `/espace-etudiant/tableau-de-bord` — Dashboard étudiant (emploi du temps, notes, documents, actualités)

**Espace administration (authentifié) :**

- `/espace-administration` — Page de redirection vers la connexion
- `/espace-administration/tableau-de-bord` — Dashboard admin (KPIs, alertes, actions rapides)
- `/espace-administration/etudiants` — Gestion des étudiants (filtres, tableau, actions)
- `/espace-administration/enseignants` — Gestion des enseignants (filtres, matières, charge horaire)
- `/espace-administration/formations` — Gestion des programmes (niveaux, cours, débouchés)
- `/espace-administration/actualites` — Gestion des actualités (workflow publication)
- `/espace-administration/annonces` — Envoi d'annonces multi-canaux (email, notification, SMS)
- `/espace-administration/comptes` — Gestion des comptes utilisateurs (rôles, statuts, réinitialisation)

### Authentification (démo)

La connexion utilise `sessionStorage` sans backend réel. Trois comptes démo sont disponibles :

| Rôle           | Email                 | Mot de passe | Redirection                              |
| -------------- | --------------------- | ------------ | ---------------------------------------- |
| Étudiant       | `etudiant@issat.cm`   | `demo123`    | `/espace-etudiant/tableau-de-bord`       |
| Enseignant     | `enseignant@issat.cm` | `demo123`    | `/espace-administration/tableau-de-bord` |
| Administration | `admin@issat.cm`      | `demo123`    | `/espace-administration/tableau-de-bord` |

> **Note** : Le rôle "Enseignant" redirige vers l'espace administration car le personnel administratif gère la saisie des notes.

### Contenu

Tout le contenu est **provisoire et fictif**, clairement identifié comme tel via des bannières « Données provisoires » sur chaque page. Les coordonnées, chiffres, témoignages, actualités et programmes sont des exemples pour la démonstration.

## Stack technique

- **Framework** : TanStack Start (React 19 + SSR)
- **Routing** : TanStack Router (file-based, type-safe)
- **État serveur** : TanStack Query
- **Styling** : Tailwind CSS v4 + shadcn/ui (Radix UI primitives)
- **Validation** : Zod
- **Langage** : TypeScript
- **Build** : Vite
- **Qualité** : ESLint + Prettier

## Développement local

```bash
# Prérequis : Node.js 20+ (via nvm recommandé)
git clone <this-repository-url>
cd issat-platform
npm install
npm run dev
```

Le serveur de développement démarre sur `http://localhost:3000`.

### Scripts disponibles

```bash
npm run dev        # Serveur de développement (SSR)
npm run build      # Build de production
npm run start      # Prévisualisation du build de production
npm run lint       # ESLint
npm run format     # Prettier (formatage)
npm run typecheck  # Vérification TypeScript
```

## Architecture des dossiers

```
src/
├── components/
│   ├── site/           # Composants du site (Header, Footer, Logo, primitives, cards)
│   └── ui/             # Composants shadcn/ui (Button, Input, Dialog, etc.)
├── data/
│   └── content.ts      # Contenu centralisé (SCHOOL, NEWS, PROGRAMMES, TESTIMONIALS, etc.)
├── integrations/
│   └── supabase/       # Configuration Supabase (auth, client, types) - non utilisé en démo
├── lib/
│   ├── demo-auth.ts    # Authentification démo (sessionStorage)
│   └── seo.ts          # Utilitaires SEO (pageMeta)
├── routes/             # Routes TanStack Router (file-based)
│   ├── __root.tsx      # Layout racine + SEO global + détection espaces privés
│   ├── index.tsx       # Accueil
│   ├── ecole.tsx       # Présentation institut
│   ├── formations.index.tsx      # Catalogue formations
│   ├── formations.$slug.tsx      # Détail formation
│   ├── admissions.tsx  # Admissions
│   ├── actualites.index.tsx      # Liste actualités
│   ├── actualites.$slug.tsx      # Détail actualité
│   ├── vie-etudiante.tsx         # Vie étudiante
│   ├── recherche.tsx   # Recherche/innovation
│   ├── contact.tsx     # Contact
│   ├── connexion.tsx   # Connexion centralisée
│   ├── espace-etudiant.index.tsx      # Redirection étudiant
│   ├── espace-etudiant.tableau-de-bord.tsx  # Dashboard étudiant
│   ├── espace-administration.index.tsx      # Redirection admin
│   ├── espace-administration.tableau-de-bord.tsx  # Dashboard admin
│   ├── espace-administration.etudiants.tsx       # Gestion étudiants
│   ├── espace-administration.enseignants.tsx     # Gestion enseignants
│   ├── espace-administration.formations.tsx      # Gestion formations
│   ├── espace-administration.actualites.tsx      # Gestion actualités
│   ├── espace-administration.annonces.tsx        # Gestion annonces
│   └── espace-administration.comptes.tsx         # Gestion comptes
└── routeTree.gen.ts    # Généré automatiquement par TanStack Router
```

## Footer & Réseaux sociaux

Le footer inclut :

- Copyright : « © 2025 ISSAT — Institut Supérieur des Sciences Appliquées et de Technologie. Tous droits réservés. »
- Navigation « L'institut » (Accueil, École, Formations, Admissions, Vie étudiante, Recherche, Contact)
- 3 placeholders réseaux sociaux (Facebook, WhatsApp, Instagram) avec `href="#"` et `aria-disabled="true"` (non cliquables en démo)

## Déploiement

Le projet est connecté à [Lovable](https://lovable.dev). Les commits poussés sur la branche `main` se synchronisent automatiquement avec l'éditeur Lovable.

**⚠️ Important** : Ne pas réécrire l'historique git publié (pas de force push, rebase, amend ou squash sur des commits déjà pushés) car cela réécrirait l'historique côté Lovable et ferait perdre l'historique du projet à l'utilisateur.

## Licence

Projet de démonstration — contenu fictif à des fins de prototype uniquement.
