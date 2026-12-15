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

Deux briques, React pour l'interface et Spring Boot pour l'API, et le strict nécessaire autour.

| Couche | Choix |
|---|---|
| Interface | React 19, TypeScript, Vite, React Router |
| Style | Tailwind CSS, éléments HTML natifs |
| Formulaires | React Hook Form, Zod |
| Bilinguisme | react-i18next (français, anglais) |
| API | Spring Boot 4, Java 21, Maven |
| Sécurité | Spring Security, jetons JWT, mots de passe hachés (BCrypt) |
| Base de données | PostgreSQL, Spring Data JPA, migrations Flyway |
| Recherche | recherche plein texte de PostgreSQL |
| Email | Spring Mail |
| Déploiement | Docker Compose, Nginx |
| Qualité | Vitest, JUnit, Playwright, Lighthouse |

**Écartés pour rester simple :** Next.js (le front est un projet statique servi par Nginx), Keycloak (la connexion est dans l'API), Redis (pas de cache au départ), shadcn/ui et TanStack Query (éléments natifs et `fetch`), GitLab CI/CD (voir les points à confirmer), Storybook et k6.

## 3. Pourquoi et comment

### 3.1 React, TypeScript et Vite

**Pourquoi.** React permet de réutiliser les mêmes composants partout, donc de garder une interface cohérente. TypeScript détecte des erreurs avant qu'elles atteignent l'utilisateur. Vite produit un site statique léger, que Nginx sert directement.

**Règles servies.** Cohérence, temps de réponse, visibilité de l'état du système.

**Comment.**
- Une page par route (React Router), chargée à la demande : le visiteur ne télécharge que ce dont il a besoin.
- Un écran de chargement et un écran d'erreur pour toute page qui attend des données.
- Images compressées et dimensionnées, polices hébergées avec le site.
- Le site étant rendu dans le navigateur, garder un titre de page et une description par route pour le référencement.

**Limite.** Sans rendu serveur, la première page est plus lente sur une connexion faible. Compenser par un code léger (objectif : moins de 1,5 Mo par page) et le tester dès le début.

### 3.2 Tailwind CSS et éléments natifs

**Pourquoi.** Tailwind fixe les couleurs, les tailles et les espacements une seule fois. Les éléments HTML natifs (`button`, `a`, `label`, `dialog`) gèrent déjà le clavier, le focus et les lecteurs d'écran.

**Règles servies.** Cohérence, accessibilité, design minimaliste.

**Comment.**
- Définir la charte (couleurs, typographie, espacements) avant la première page.
- Contraste d'au moins 4,5:1 pour le texte courant.
- Zones tactiles de 44 px recommandées (WCAG 2.2 AA impose au moins 24 px).
- Focus toujours visible.
- Ne jamais transmettre une information par la couleur seule : « Brouillon » et « Publié » s'écrivent et s'accompagnent d'une icône.

### 3.3 React Hook Form et Zod

**Pourquoi.** La connexion, le changement de mot de passe et les formulaires de l'administration (publications, FAQ, formations, comptes étudiants) sont les endroits où l'utilisateur risque le plus de se tromper ou de perdre son travail.

**Règles servies.** Prévention et correction des erreurs, guidage, contrôle par l'utilisateur.

**Comment.**
- Message d'erreur à côté du champ, en langage simple, avec la correction attendue.
- La même règle vérifiée côté interface (Zod) et côté serveur (Bean Validation).
- Confirmation avant une action irréversible, comme la suppression d'une publication ou d'une formation.
- Jamais de notes ni de données sensibles gardées sur un poste partagé.
- Les appels à l'API passent par `fetch`, avec un état « chargement », « échec » et « réessayer », y compris pour les notes quand leur système est indisponible.

### 3.4 react-i18next

**Pourquoi.** La vitrine doit être bilingue.

**Règles servies.** Compatibilité avec l'utilisateur, contrôle explicite.

**Comment.** Aucun texte écrit en dur dans les composants ; fichiers `fr.json` et `en.json` ; sélecteur de langue visible sur toutes les pages et conservant la page courante.

### 3.5 Spring Boot

**Pourquoi.** Il impose une structure claire, utile pour travailler à plusieurs, et sa gestion de la sécurité par rôle est mature.

**Règles servies.** Fiabilité, gestion des erreurs, sécurité.

**Comment.**
- Un module par domaine : formation, publication, FAQ, emploi du temps, compte, et un connecteur vers le système de notes.
- Droits vérifiés **dans l'API**, pas seulement en masquant des boutons.
- Le connecteur interroge le système de notes en lecture seule avec le matricule de l'étudiant connecté, avec un délai maximal et une erreur claire s'il ne répond pas. Il ne conserve aucune note.
- Erreurs renvoyées dans un format unique, que l'interface traduit en message compréhensible.
- Listes paginées pour limiter le poids des réponses.
- Contrat OpenAPI généré (springdoc) pour que le front et le back s'accordent.

### 3.6 PostgreSQL, Spring Data JPA et Flyway

**Pourquoi.** PostgreSQL assure des transactions fiables pour les comptes et les contenus. Il fournit aussi la recherche plein texte, ce qui évite un moteur de recherche séparé.

**Règles servies.** Fiabilité, temps de réponse.

**Comment.**
- Aucune note n'est stockée : elles viennent du système de notes.
- Structure de la base modifiée uniquement par des scripts Flyway.
- Sauvegarde quotidienne avec copie hors du serveur, et restauration testée.
- Si un test de charge montre des lenteurs sur les pages publiques, ajouter un cache à ce moment-là, pas avant.

### 3.7 Spring Security

**Pourquoi.** Il fournit la connexion, les rôles et la protection des routes dans l'API, sans serveur supplémentaire pour seulement deux rôles.

**Règles servies.** Sécurité, charge de travail réduite.

**Comment.**
- Rôles : étudiant et administrateur. Les visiteurs n'ont pas de compte.
- Pas d'auto-inscription : l'administrateur crée les comptes étudiants, avec leur matricule ; l'étudiant choisit son mot de passe grâce à un lien reçu par email.
- Mots de passe hachés avec BCrypt, dans `Utilisateur.motDePasseHache`. Jamais en clair.
- Jeton JWT conservé dans un cookie inaccessible au JavaScript (`HttpOnly`, `Secure`, `SameSite`), qui expire après une durée d'inactivité.
- Blocage temporaire après plusieurs échecs de connexion : compteur d'échecs conservé côté serveur.
- Réinitialisation du mot de passe par un lien à durée limitée et à usage unique, envoyé par Spring Mail ; la réponse est la même que l'email existe ou non.
- Après connexion, envoyer l'étudiant sur son espace (notes, emploi du temps) et l'administrateur sur l'administration.
- Autoriser le collage et les gestionnaires de mots de passe (WCAG 2.2, authentification accessible).

**Limite.** La réinitialisation et le blocage sont à écrire par l'équipe : c'est ce que Keycloak aurait fourni. À tester avec soin, car c'est la partie la plus sensible du site.

### 3.8 Docker et Nginx

**Pourquoi.** Tout le monde travaille dans le même environnement et la plateforme peut être relancée vite après une panne.

**Comment.** `docker compose up` démarre l'ensemble : PostgreSQL, l'API et Nginx. Nginx sert le front statique, transmet `/api` à l'API, gère HTTPS et la compression.

## 4. Des exigences aux vérifications

| Exigence | Moyen technique | Vérification |
|---|---|---|
| Moins de 3 s en 3G, moins de 1,5 Mo par page | pages chargées à la demande, images optimisées, compression Nginx | Lighthouse avec réseau ralenti |
| 3 clics au plus | menus organisés selon les besoins des usagers, recherche | parcours Playwright |
| WCAG 2.2 AA | HTML natif, charte contrastée | axe (dans Playwright), WAVE, essai au clavier |
| Mobile d'abord | styles écrits pour petit écran puis élargis | essais sur de vrais téléphones Android |
| Facilité d'apprentissage | espace étudiant et administration séparés, vocabulaire courant | 5 utilisateurs par profil, questionnaire SUS |
| Accès selon le rôle | Spring Security | tests d'accès interdits |
| Notes lisibles seulement par leur étudiant | matricule pris sur la session, pas sur la page | test d'accès aux notes d'un autre étudiant |
| Site utilisable si le système de notes est en panne | délai maximal, message clair | essai avec le système de notes coupé |
| Contenus légers | pages HTML | contrôle des pages d'admission |

Il n'y a pas de brochures à télécharger : les informations de formation et d'admission sont des pages HTML. L'emploi du temps est un PDF par formation ; il s'ouvre depuis l'espace de l'étudiant et doit rester assez léger pour une connexion 3G.

## 5. Ordre de mise en place

1. Node.js, Java 21, Docker ; création des deux projets.
2. Charte graphique et composants de base.
3. PostgreSQL et Flyway.
4. Spring Security et rôles.
5. Module visiteur, puis étudiant (avec le connecteur vers le système de notes), puis administrateur.
6. Tests de charge, corrections.

**Si le temps manque**, reporter dans l'ordre : l'intégration continue, la recherche plein texte, les tests de charge. Ne pas reporter l'accessibilité, les droits d'accès (surtout l'accès aux notes) ni les tests avec des utilisateurs.

## 6. Points à confirmer avant l'installation

- Utiliser **Node.js 24 LTS** : la version 20 n'est plus maintenue.
- Garder la version de TypeScript installée par l'outil de création du projet Vite, sans forcer la 7.
- Figer les versions exactes dans `package.json` et `pom.xml`.
- Choisir un hébergement avec assez de mémoire pour l'API et la base (4 Go suffisent sans Keycloak).
- Le cahier des charges prévoit GitLab, mais le dépôt actuel est sur GitHub : choisir GitLab CI, GitHub Actions, ou aucune intégration continue.
- **Système de notes :** mode d'accès (API, base ou fichier), format des données et authentification entre les deux systèmes. Sans cela, le module étudiant ne peut pas être terminé.
- **Envoi d'email :** Spring Mail suppose un serveur SMTP (fournisseur de l'école ou service externe) pour la création de compte et la réinitialisation du mot de passe.
- **Stockage des PDF d'emploi du temps :** disque du serveur ou stockage d'objets ; taille maximale à fixer.
- **Langue des contenus :** les publications, formations et la FAQ sont-elles saisies en français et en anglais, ou seule l'interface est-elle bilingue ?
