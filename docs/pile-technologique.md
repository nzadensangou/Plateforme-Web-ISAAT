# Pile technologique et respect des règles d'IHM

Plateforme web de l'école — projet IHM, 4GI, groupe 5. Décembre 2026.

## 1. Principes de choix

Un outil est retenu s'il aide à respecter au moins une règle d'ergonomie ou une exigence du cahier des charges, s'il est gratuit, documenté et réaliste pour une équipe d'étudiants avec un délai court (remise le 03/01/2027).

**Aucun outil ne garantit à lui seul une bonne IHM.** Il la facilite ; les maquettes et les tests avec des utilisateurs la prouvent.

Référentiels utilisés :

- les **critères ergonomiques de Bastien et Scapin** (guidage, charge de travail, contrôle explicite, adaptabilité, gestion des erreurs, cohérence, signifiance des codes, compatibilité) ;
- les **10 heuristiques de Nielsen** ;
- la norme d'accessibilité **WCAG 2.2, niveau AA** ;
- l'approche **mobile d'abord**.

## 2. La pile en un coup d'œil

| Couche | Choix |
|---|---|
| Interface | Next.js 16, React 19, TypeScript |
| Style et composants | Tailwind CSS 4, shadcn/ui (primitives Radix) |
| Formulaires | React Hook Form, Zod |
| Données côté client | TanStack Query |
| Bilinguisme | next-intl (français, anglais) |
| API | Spring Boot 4, Java 21, Maven |
| Base de données | PostgreSQL, migrations Flyway |
| Recherche | recherche plein texte de PostgreSQL |
| Cache | Redis |
| Authentification | Keycloak, Spring Security, Auth.js (next-auth) |
| Déploiement | Docker Compose, Nginx, GitLab CI/CD |
| Qualité | Vitest, Playwright, axe, Lighthouse CI, k6 |

## 3. Pourquoi et comment

### 3.1 Next.js, React et TypeScript

**Pourquoi.** Les pages publiques peuvent être préparées sur le serveur : le visiteur voit le contenu vite, même sur un téléphone avec une connexion lente. React permet de réutiliser les mêmes composants partout, donc de garder une interface cohérente. TypeScript détecte des erreurs avant qu'elles atteignent l'utilisateur.

**Règles servies.** Cohérence, temps de réponse, visibilité de l'état du système.

**Comment.**
- Composants serveur par défaut ; composant client uniquement s'il y a une interaction.
- Pages vitrine pré-générées et actualisées périodiquement.
- Un écran de chargement (`loading.tsx`) et un écran d'erreur (`error.tsx`) pour les pages qui attendent des données.
- Images servies par `next/image`, polices hébergées avec le site.

### 3.2 Tailwind CSS et shadcn/ui

**Pourquoi.** Tailwind fixe les couleurs, les tailles et les espacements une seule fois. Les primitives Radix utilisées par shadcn/ui gèrent le clavier, le focus et les lecteurs d'écran pour les menus et les boîtes de dialogue.

**Règles servies.** Cohérence, accessibilité, design minimaliste.

**Comment.**
- Définir la charte (couleurs, typographie, espacements) avant la première page.
- Contraste d'au moins 4,5:1 pour le texte courant.
- Zones tactiles de 44 px recommandées (WCAG 2.2 AA impose au moins 24 px).
- Focus toujours visible.
- Ne jamais transmettre une information par la couleur seule : « Brouillon » et « Publié » s'écrivent et s'accompagnent d'une icône.
- Documenter les composants dans Storybook si le délai le permet.

### 3.3 React Hook Form, Zod et TanStack Query

**Pourquoi.** La connexion, le changement de mot de passe et les formulaires de l'administration (publications, FAQ, formations, comptes étudiants) sont les endroits où l'utilisateur risque le plus de se tromper ou de perdre son travail.

**Règles servies.** Prévention et correction des erreurs, guidage, contrôle par l'utilisateur.

**Comment.**
- Message d'erreur à côté du champ, en langage simple, avec la correction attendue.
- La même règle vérifiée côté interface (Zod) et côté serveur (Bean Validation).
- Confirmation avant une action irréversible, comme la suppression d'une publication ou d'une formation.
- Saisies conservées en cas de coupure (brouillon local, effacé à la déconnexion ; jamais de notes ni de données sensibles sur un poste partagé).
- Pour les notes, l'état « indisponible » est un cas normal : message clair et bouton pour réessayer.
- TanStack Query affiche les états « chargement », « échec » et « réessayer ».

### 3.4 next-intl

**Pourquoi.** La vitrine doit être bilingue.

**Règles servies.** Compatibilité avec l'utilisateur, contrôle explicite.

**Comment.** Aucun texte écrit en dur dans les composants ; fichiers `fr.json` et `en.json` ; sélecteur de langue visible sur toutes les pages et conservant la page courante.

### 3.5 Spring Boot

**Pourquoi.** Il impose une structure claire, utile pour travailler à plusieurs, et sa gestion de la sécurité par rôle est mature.

**Règles servies.** Fiabilité, gestion des erreurs, sécurité.

**Comment.**
- Un module par domaine : formation, publication, FAQ, emploi du temps, compte, et un connecteur vers le système de notes.
- Le connecteur interroge le système de notes en lecture seule avec le matricule de l'étudiant connecté, avec un délai maximal et une erreur claire s'il ne répond pas. Il ne conserve aucune note.
- Droits vérifiés **dans l'API**, pas seulement en masquant des boutons.
- Erreurs renvoyées dans un format unique, que l'interface traduit en message compréhensible.
- Listes paginées pour limiter le poids des réponses.
- Contrat OpenAPI généré pour que le front et le back s'accordent.

### 3.6 PostgreSQL, Flyway et Redis

**Pourquoi.** PostgreSQL assure des transactions fiables pour les comptes et les contenus. Il fournit aussi la recherche plein texte, ce qui évite un moteur de recherche séparé. Redis absorbe les pics de consultation.

**Règles servies.** Fiabilité, temps de réponse.

**Comment.**
- Aucune note n'est stockée : elles viennent du système de notes.
- Structure de la base modifiée uniquement par des scripts Flyway.
- Redis pour les contenus publics très consultés ; vider le cache dès qu'une information est modifiée. Jamais de notes dans le cache. Il peut être ajouté après le premier test de charge.
- Sauvegarde quotidienne avec copie hors du serveur, et restauration testée.

### 3.7 Keycloak

**Pourquoi.** Il fournit la connexion, les rôles, l'expiration des sessions et le blocage après des essais ratés, sans que l'équipe les programme.

**Règles servies.** Sécurité, charge de travail réduite.

**Comment.**
- Rôles : étudiant et administrateur. Les visiteurs n'ont pas de compte.
- Pas d'auto-inscription : l'administrateur crée les comptes étudiants, avec leur matricule.
- Personnaliser la page de connexion avec la charte et les deux langues, sinon la cohérence est rompue.
- Autoriser le collage et les gestionnaires de mots de passe (WCAG 2.2, authentification accessible).
- Après connexion, envoyer l'étudiant sur son espace (notes, emploi du temps) et l'administrateur sur l'administration.
- Jetons conservés dans des cookies inaccessibles au JavaScript.

**Limite.** Keycloak demande de la mémoire et un temps d'apprentissage. Il faut le tester dès le début de la phase d'authentification.

### 3.8 Docker, Nginx et GitLab CI

**Pourquoi.** Tout le monde travaille dans le même environnement et la plateforme peut être relancée vite après une panne.

**Comment.** `docker compose up` démarre l'ensemble ; Nginx gère HTTPS et la compression ; à chaque envoi de code, la chaîne lance les tests avant de déployer.

## 4. Des exigences aux vérifications

| Exigence | Moyen technique | Vérification |
|---|---|---|
| Moins de 3 s en 3G, moins de 1,5 Mo par page | rendu serveur, images optimisées, compression | Lighthouse CI avec réseau ralenti |
| 3 clics au plus | menus organisés selon les besoins des usagers, recherche | parcours Playwright |
| WCAG 2.2 AA | composants accessibles, charte contrastée | axe, WAVE, essai au clavier |
| Mobile d'abord | styles écrits pour petit écran puis élargis | essais sur de vrais téléphones Android |
| Facilité d'apprentissage | espace étudiant et administration séparés, vocabulaire courant | 5 utilisateurs par profil, questionnaire SUS |
| Accès selon le rôle | Keycloak, Spring Security | tests d'accès interdits |
| Pic de connexions | pagination, cache | k6 |
| Notes lisibles seulement par leur étudiant | matricule pris sur la session, pas sur la page | test d'accès aux notes d'un autre étudiant |
| Site utilisable si le système de notes est en panne | délai maximal, message clair | essai avec le système de notes coupé |
| Contenus légers | pages HTML à la place des PDF | contrôle des pages d'admission |

Il n'y a pas de brochures à télécharger : les informations de formation et d'admission sont des pages HTML. L'emploi du temps est un PDF par formation ; il s'ouvre depuis l'espace de l'étudiant et doit rester assez léger pour une connexion 3G.

## 5. Ordre de mise en place

1. Node.js, Java 21, Docker ; création des deux projets.
2. Charte graphique et composants de base.
3. PostgreSQL et Flyway.
4. Keycloak et rôles.
5. Module visiteur, puis étudiant (avec le connecteur vers le système de notes), puis administrateur.
6. Redis, tests de charge, corrections.

**Si le temps manque**, reporter dans l'ordre : Storybook, Redis, GitLab CI. Ne pas reporter l'accessibilité, les droits d'accès (surtout l'accès aux notes) ni les tests avec des utilisateurs.

## 6. Points à confirmer avant l'installation

- Utiliser **Node.js 24 LTS** : la version 20 n'est plus maintenue.
- Garder la version de TypeScript installée par l'outil de création de Next.js, sans forcer la 7.
- Figer les versions exactes dans `package.json` et `pom.xml`.
- Choisir un hébergement disposant d'assez de mémoire pour Keycloak, l'API et la base (8 Go conseillés).
- Le cahier des charges prévoit GitLab, mais le dépôt actuel est sur GitHub : choisir GitLab ou GitHub Actions.
- **Système de notes :** mode d'accès (API, base ou fichier), format des données et authentification entre les deux systèmes. Sans cela, le module étudiant ne peut pas être terminé.
- **Mots de passe :** `Utilisateur` contient `motDePasseHache` dans le diagramme de classes, alors que Keycloak gère les mots de passe. Choisir un seul endroit.
- **Envoi d'email :** le changement et la réinitialisation du mot de passe, et la création d'un compte, supposent un service de messagerie, absent de la pile.
- **Stockage des PDF d'emploi du temps :** disque du serveur ou stockage d'objets ; taille maximale à fixer.
- **Langue des contenus :** les publications, formations et la FAQ sont-elles saisies en français et en anglais, ou seule l'interface est-elle bilingue ?
