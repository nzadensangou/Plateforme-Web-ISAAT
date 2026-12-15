# Audit du 2026-12-15

## Agent
Claude Code (claude-sonnet-5-5)

## Sujet
Pile technologique — `.agents/pile-technologique/`

Voir aussi `.agents/diagramme-classes-metier/` (audit 2026-12-15-04), qui avait
aligné la pile sur le périmètre fonctionnel sans en changer les technologies.

## Tâches réalisées
- Réécriture de `docs/pile-technologique.md` pour alléger la pile, à la demande de
  l'utilisateur : « juste React, Spring Boot et tout ce qui va avec ».
- Mise à jour du tableau « Technologies » et de l'arborescence de `README.md`.
- Mise à jour de 4 diagrammes de séquence technique (voir
  `.agents/diagrammes-de-sequence/`).

## Décisions et résultats
- Deux choix demandés à l'utilisateur :
  - front-end : **React seul avec Vite**, sans Next.js ;
  - connexion : **Spring Security seul**, sans Keycloak.
- Pile retenue : React 19, TypeScript, Vite, React Router, Tailwind CSS, React Hook
  Form, Zod, react-i18next ; Spring Boot 4, Java 21, Maven, Spring Security (JWT,
  BCrypt), Spring Data JPA, Flyway, PostgreSQL, Spring Mail ; Docker Compose, Nginx ;
  Vitest, JUnit, Playwright, Lighthouse.
- Écartés, sans que l'utilisateur les ait nommés un par un : Redis, shadcn/ui,
  TanStack Query, Auth.js, Storybook, k6, et l'intégration continue GitLab (désormais
  à confirmer). Ce sont des déductions de « tout ce qui va avec » ; à corriger si
  l'utilisateur en veut certains.
- Le point ouvert « stockage des mots de passe » est résolu : `Utilisateur.motDePasseHache`
  reste dans le diagramme de classes, haché avec BCrypt.
- La réinitialisation du mot de passe, le blocage après échecs et le jeton d'activation
  sont à écrire par l'équipe. Ils demandent des données techniques absentes du
  diagramme de classes métier : compteur d'échecs, jeton de réinitialisation et son
  expiration.
- Mémoire conseillée ramenée de 8 Go à 4 Go, sans Keycloak.

## Points restant à traiter
- Les points ouverts qui subsistent sont dans la section 6 du document : système de
  notes, serveur SMTP, stockage des PDF, langue des contenus, choix de l'intégration
  continue.
- Le rendu serveur disparaît : la première page est plus lente sur une connexion
  faible. À mesurer avec Lighthouse dès le début.
- Les données techniques d'authentification (échecs, jetons) ne figurent dans aucun
  diagramme.

## Fichiers concernés
- `docs/pile-technologique.md`
- `README.md`
