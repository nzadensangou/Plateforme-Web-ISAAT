# Plateforme web ISSAT

Plateforme web unifiée et bilingue pour une école supérieure : une vitrine publique pour informer, et des espaces sécurisés par rôle pour travailler.

Projet de l'unité d'enseignement **IHM** — École Nationale Supérieure Polytechnique de Yaoundé, département de génie informatique, 4GI, groupe 5.
Maître d'ouvrage : **Pr. BATCHAKUI** — année académique 2026 / 2027.

## Contexte

Au Cameroun, les informations sur les écoles supérieures (concours, filières, frais) sont souvent dispersées, tardives ou enfermées dans des PDF lourds. Dans l'établissement, les emplois du temps, les notes et les démarches passent par des canaux éparpillés.

La plateforme répond à trois besoins :

- centraliser l'information ;
- valoriser l'offre de formation et rendre les conditions d'admission compréhensibles ;
- simplifier les échanges entre l'école, les candidats, les étudiants et les enseignants.

## Profils et fonctionnalités

| Profil | Accès | Fonctionnalités |
|---|---|---|
| Visiteurs, parents, futurs bacheliers | Libre | Présentation de l'école, formations, concours, grille des frais, brochures, FAQ, contact, recherche |
| Étudiants | Connecté | Tableau de bord, emploi du temps et examens, notes, communiqués, liens Moodle, requêtes, recherche |
| Enseignants | Connecté | Saisie des notes de leur matière |
| Administration | Connecté | Actualités et avis, concours, emplois du temps, validation des notes, requêtes et messages |
| Alumni et entreprises | Connecté | Annuaire, offres de stage et d'emploi, événements, partenariats |

## Technologies

| Besoin | Outil |
|---|---|
| Front-end | Next.js, React, TypeScript, Tailwind CSS |
| Back-end (API) | Spring Boot |
| Base de données | PostgreSQL, Redis (cache) |
| Authentification et rôles | Keycloak, OAuth2, JWT |
| Conteneurs | Docker, Docker Compose |
| Intégration et déploiement | GitLab CI/CD |
| Conception | Figma, Storybook, draw.io ou StarUML |
| Vérification | Vitest ou Jest, Playwright ou Cypress, Lighthouse, WAVE, k6 |

## Exigences de qualité

- **Rapidité :** pages de moins de 1,5 Mo, ouvertes en moins de 3 secondes en 3G.
- **Mobile d'abord :** conception pensée pour le téléphone, Android en priorité.
- **Ergonomie :** tâches principales en 3 clics au plus.
- **Accessibilité :** WCAG 2.2 niveau AA.
- **Sécurité :** HTTPS, mots de passe protégés, accès limités selon le rôle.
- **Notes :** chaque modification est tracée ; une note validée est verrouillée.
- **Conservation des données :** sauvegarde quotidienne selon la règle 3-2-1, remise en service en moins de 4 heures.
- **Disponibilité :** 99 % visée.

## Hors périmètre de la version 1

Paiement en ligne, application mobile native, branchement automatique au système de gestion existant, visioconférence et plateforme de cours complète. Les assistants ACNO-Public et ACNO-Interne sont prévus pour la V2.

## Organisation du dépôt

```text
├── docs/       cahier des charges, UML, base de données, maquettes, API, tests, rapports
├── frontend/   application Next.js
├── backend/    API Spring Boot
├── infra/      Keycloak, Nginx, scripts de sauvegarde
└── tests/      tests de charge
```

> Les maquettes interactives du front-end sont dans `frontend/` (voir `frontend/README.md`). L’API, la base de données et l’authentification ne sont pas encore développées.

## Planning

| Phase | Dates |
|---|---|
| Cahier des charges | 04/12 – 06/12/2026 |
| Analyse et modélisation UML | 07/12 – 10/12/2026 |
| Base de données et maquettes | 11/12 – 14/12/2026 |
| Mise en place de l'environnement | 15/12 – 16/12/2026 |
| Authentification et rôles | 17/12 – 20/12/2026 |
| Module visiteur | 21/12 – 23/12/2026 |
| Module étudiant | 24/12 – 28/12/2026 |
| Module administrateur | 29/12 – 31/12/2026 |
| Tests | 01/01 – 02/01/2027 |
| Corrections et remise | 03/01/2027 |

## Équipe (groupe 5)

1. TCHOULI DAGWO Allan Dolcy — chef de groupe
2. MVOGO EKAM Paul Salomon
3. KONGNI TCHINDA Jude Roland
4. KENGUE JIOTSOP Abel Tite
5. TCHASSEM KAMWA Randy Aaron
6. DJOKAM MFOMO Charles
7. TECLE Victoire Ngog Franck
8. KOTCHAP TINGA Blessing
9. FONKEU SADEU Wilfried
10. TONLEU TSAFACK Etienne Cesar
11. NGUELE André Jonathan
12. NSANGOU NZADE Christian
13. TAZI TCHOFFO Dimitri Joel
