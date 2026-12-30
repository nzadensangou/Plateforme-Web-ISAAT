# ISSAT — Institut Supérieur des Sciences Appliquées et de Technologie

Plateforme institutionnelle pour l'ISSAT (Cameroun), construite avec TanStack Start (React 19 + SSR), TanStack Router, TanStack Query, Tailwind CSS v4 et shadcn/ui.

## Description

Ce projet est une plateforme institutionnelle pour l'Institut Supérieur des Sciences Appliquées et de Technologie (ISSAT), établissement d'enseignement supérieur au Cameroun.

### Structure du projet

**Site vitrine public (11 pages) :**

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
- `/partenaires` — Offres de stage et partenaires (6 offres fictives, 6 partenaires fictifs, bannière démo)

**Espace étudiant (démo, sans authentification réelle) :**

- `/espace-etudiant` — Page de redirection vers la connexion
- `/connexion` — Page de connexion centralisée avec comptes démo
- `/espace-etudiant/tableau-de-bord` — Dashboard étudiant (emploi du temps, notes, documents, actualités)

**Espace administration (démo, données fictives) :**

- `/espace-administration` — Page de redirection vers la connexion
- `/espace-administration/tableau-de-bord` — Dashboard admin (KPIs, alertes, actions rapides)
- `/espace-administration/etudiants` — Consultation et filtres sur une liste fictive d'étudiants
- `/espace-administration/enseignants` — Consultation et filtres sur une liste fictive d'enseignants
- `/espace-administration/formations` — Consultation des programmes fictifs (niveaux, cours, débouchés)
- `/espace-administration/actualites` — Consultation et simulation du workflow de publication
- `/espace-administration/annonces` — Simulation de création d'annonce (aucun envoi réel)
- `/espace-administration/comptes` — Consultation de comptes fictifs (rôles et statuts)

Les actions des espaces privés sont des démonstrations côté interface : elles ne créent,
ne modifient ni ne suppriment de données persistantes.

### Authentification (démo)

La connexion utilise `sessionStorage` sans backend réel. Deux comptes démo sont disponibles :

| Rôle           | Email                             | Mot de passe | Redirection                              |
| -------------- | --------------------------------- | ------------ | ---------------------------------------- |
| Étudiant       | `nadege.mbarga@etu.issat.example` | `demo-2026`  | `/espace-etudiant/tableau-de-bord`       |
| Administration | `admin@issat.example`             | `demo-admin` | `/espace-administration/tableau-de-bord` |

Les sessions sont conservées dans `sessionStorage` et disparaissent à la fermeture de l'onglet.
Cette authentification de démonstration n'est ni sécurisée ni reliée aux comptes Supabase.
Le rôle enseignant est prévu dans l'architecture, mais aucun compte ni espace enseignant n'est
accessible dans le prototype.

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
│   ├── content.ts      # Contenu centralisé (SCHOOL, NEWS, PROGRAMMES, TESTIMONIALS, etc.)
│   └── demo-espaces.ts # Données fictives des espaces privés
├── integrations/
│   └── supabase/       # Connexion Supabase utilisée par le formulaire de contact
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
│   ├── partenaires.tsx # Offres de stage et partenaires
│   ├── connexion.tsx   # Connexion centralisée
│   ├── espace-etudiant.index.tsx      # Redirection étudiant
│   ├── espace-etudiant.tableau-de-bord.tsx  # Dashboard étudiant
│   ├── espace-administration.index.tsx      # Redirection admin
│   ├── espace-administration.tableau-de-bord.tsx  # Dashboard admin
│   ├── espace-administration.etudiants.tsx       # Gestion étudiants
│   ├── espace-administration.formations.tsx      # Gestion formations
│   ├── espace-administration.actualites.tsx      # Gestion actualités
│   ├── espace-administration.annonces.tsx        # Gestion annonces
│   └── espace-administration.comptes.tsx         # Gestion comptes
└── routeTree.gen.ts    # Généré automatiquement par TanStack Router
```

## Footer & Réseaux sociaux

Le footer inclut :

- Copyright : « © 2026 ISSAT. »
- Liens vers les pages publiques et les pages légales
- Trois noms de comptes fictifs pour Facebook, WhatsApp et Instagram, qui ouvrent les pages de connexion des plateformes (ce ne sont pas des comptes officiels de l'ISSAT)

## Licence

Projet de démonstration — contenu fictif à des fins de prototype uniquement.
