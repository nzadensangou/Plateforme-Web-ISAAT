# Audit du 2026-12-15

## Agent
Copilot

## Sujet
Essai du site — `.agents/site/`

## Tâches réalisées
- Vérification de la compilation du front-end avec `npm run build` : réussie.
- Vérification du back-end avec `mvn test` : compilation réussie, mais aucun test
  automatisé n'est présent.
- Vérification de `site/docker-compose.yml` : configuration valide ; PostgreSQL
  répond en état `healthy`.
- Vérification des services déjà disponibles sur `localhost:5173` et
  `localhost:8080`. Les tentatives de démarrage d'instances supplémentaires ont
  échoué car les ports et le verrou Vite étaient déjà utilisés ; l'essai a donc
  été fait sur le site déjà actif.
- Parcours API vérifiés : routes publiques (école, formations, publications,
  FAQ, recherche), connexion étudiant et administrateur, notes, emploi du temps
  PDF et écrans API d'administration.
- Vérification d'accès : l'étudiant reçoit `403` sur l'API d'administration ;
  les connexions et accès autorisés retournent `200`.
- Parcours navigateur vérifiés : connexion étudiant, affichage des notes et du
  PDF d'emploi du temps, recherche, changement de langue, connexion admin et
  affichage des onglets d'administration.

## Décisions et résultats
- Le prototype s'exécute et ses parcours existants principaux répondent.
- Les données de l'école et plusieurs contenus sont encore des exemples ; les
  remplacer nécessite les informations officielles.
- Les fonctionnalités décrites mais absentes du prototype comprennent la
  gestion administrative des départements/formations, la gestion des comptes
  étudiants et la réinitialisation du mot de passe.
- Aucune modification du code fonctionnel n'a été faite pendant cet état des
  lieux.

## Points restant à traiter
- Confirmer si la demande consiste à stabiliser et documenter les fonctions
  actuelles ou à implémenter également toutes les fonctions manquantes.
- Si la réinitialisation du mot de passe est demandée, choisir le mécanisme de
  démonstration (service d'envoi de courriel ou autre flux).
- Ajouter des tests automatisés au back-end et des tests de parcours au
  front-end.
- Remplacer le contenu de démonstration par les textes et coordonnées validés
  par l'école.

## Fichiers concernés
- `site/frontend/package.json`
- `site/backend/pom.xml`
- `site/docker-compose.yml`
- `site/backend/src/main/resources/application.yml`
- `site/backend/src/main/resources/db/migration/V2__donnees_demonstration.sql`
- `site/backend/src/main/java/com/isaat/site/api/AdminController.java`
- `site/frontend/src/admin/Admin.tsx`
- `.agents/site/site.md`

# Audit du 2026-12-15-02

## Agent
Copilot

## Sujet
Essai du site — `.agents/site/`

## Tâches réalisées
- Lecture des descriptions textuelles de « Gérer l'offre de formation »,
  « Gérer les comptes étudiants » et « Changer ou réinitialiser son mot de
  passe ».
- Prise en compte du choix de l'utilisateur de compléter les fonctions prévues
  et de suivre le flux déjà décrit pour la réinitialisation.

## Décisions et résultats
- Le flux de mot de passe suit la description : réponse identique si l'adresse
  existe ou non, lien par email, durée limitée, usage unique ; un lien expiré
  ou déjà utilisé est refusé.
- La création de compte étudiant envoie également un lien permettant de
  choisir le premier mot de passe.
- Spring Mail est déjà retenu dans `docs/pile-technologique.md`; la démo locale
  utilisera un serveur SMTP de test, sans identifiants réels.
- La gestion de l'offre permettra de gérer départements et formations ; la
  suppression sera refusée si le département contient des formations ou si la
  formation a des étudiants rattachés, conformément aux descriptions.

## Points restant à traiter
- Implémenter les API, migrations, interfaces d'administration et pages de
  récupération/réinitialisation ; ajouter des tests et vérifier par parcours.
- Remplacer ultérieurement les données d'école et de démonstration par les
  informations officielles.

## Fichiers concernés
- `diagrammes/cas_dutilisation/descriptions textuelles/cas/changer-ou-reinitialiser-son-mot-de-passe.tex`
- `diagrammes/cas_dutilisation/descriptions textuelles/cas/gerer-les-comptes-etudiants.tex`
- `diagrammes/cas_dutilisation/descriptions textuelles/cas/gerer-l-offre-de-formation.tex`
- `docs/pile-technologique.md`
- `.agents/site/site.md`

# Audit du 2026-12-15-03

## Agent
Copilot

## Sujet
Finalisation de l'essai du site

## Tâches réalisées
- Implémentation de la gestion des départements, formations et comptes
  étudiants dans l'API et l'administration du front-end.
- Ajout de la migration Flyway V3 pour les jetons de réinitialisation et les
  contraintes d'unicité insensibles à la casse.
- Ajout des pages de demande et de consommation de liens de mot de passe, et
  envoi des courriels de démonstration via Spring Mail/Mailpit.
- Ajout de cinq tests unitaires pour les liens (empreinte stockée, expiration,
  usage unique, adresse inconnue et échec SMTP).
- Lors du parcours réel, correction de la persistance du nouveau mot de passe :
  le dépôt charge maintenant l'utilisateur associé au jeton avec un `EntityGraph`,
  puis sauvegarde explicitement cette entité. Le parcours a confirmé la mise à
  jour en base et la connexion avec le nouveau mot de passe.
- Traitement des collisions concurrentes sur email et matricule : les contraintes
  uniques en base sont traduites en réponses `409` ciblées, sans masquer les
  autres erreurs d'intégrité.
- Mise à jour du README avec l'état du prototype, les commandes de démarrage,
  les comptes locaux de démonstration et les précautions de production.
- Création du `.gitignore` racine pour exclure les sorties Maven/Vite, les
  dépendances Node, les fichiers locaux d'environnement, le stockage généré et
  les fichiers intermédiaires LaTeX, tout en conservant les PDF livrables.

## Vérifications
- `cd site/backend && mvn -q test` : réussi, 7 tests, aucune erreur ni échec.
- `cd site/frontend && npm run build` : réussi (TypeScript et Vite).
- `docker compose -f site/docker-compose.yml config --quiet` : réussi.
- Démarrage d'une instance temporaire sur le port 8081 : Flyway a appliqué V3,
  puis le schéma a redémarré sans migration supplémentaire.
- Parcours API : connexion administrateur, accès refusé sans authentification,
  création/modification/suppression de départements et formations, protections
  contre les suppressions liées, création/invitation d'étudiant, détection des
  doublons email/matricule et traitement des collisions concurrentes, activation/
  désactivation et rejet de session après désactivation.
- Parcours mot de passe : réponses identiques pour adresse connue/inconnue,
  réception par Mailpit, lien utilisable une fois, changement vérifié par une
  nouvelle connexion.
- Parcours navigateur sur le port 5174 : connexion admin, affichage des onglets
  d'offre et de comptes, formulaire de récupération et réinitialisation.
- Toutes les données QA créées (compte, formation, département et courriels) ont
  été supprimées. Les données de démonstration n'ont pas été modifiées.

Les avertissements Mockito/JDK et le journal d'erreur SMTP sont attendus dans
le test qui simule volontairement l'indisponibilité du serveur de courriel.

## État des services
- Les instances préexistantes sur les ports 8080 et 5173 n'ont pas été arrêtées.
- Les instances temporaires de vérification ont utilisé les ports 8081 et 5174 ;
  elles sont arrêtées à la fin de l'audit.
- PostgreSQL (5433) et Mailpit (8025) restent disponibles pour le développement
  local. La boîte Mailpit a été vidée après les tests.

## Limites restantes
- Les textes, coordonnées, contenus et documents de démonstration doivent être
  remplacés ou validés par l'école.
- Les valeurs de sécurité, le SMTP, HTTPS et l'intégration réelle du système de
  notes doivent être configurés avant un déploiement.
- Les tests d'accessibilité, de charge et de déploiement réel restent à réaliser.

## Fichiers concernés
- `.gitignore`
- `README.md`
- `site/backend/src/main/java/com/isaat/site/api/AdminController.java`
- `site/backend/src/main/java/com/isaat/site/api/AuthController.java`
- `site/backend/src/test/java/com/isaat/site/api/AdminControllerTest.java`
- `site/backend/src/main/java/com/isaat/site/repo/Depots.java`
- `site/backend/src/main/java/com/isaat/site/service/JetonMotDePasseService.java`
- `site/backend/src/main/resources/db/migration/V3__gestion_offre_comptes_et_mots_de_passe.sql`
- `site/frontend/src/admin/AdminOffre.tsx`
- `site/frontend/src/admin/AdminEtudiants.tsx`
- `site/frontend/src/pages/ReinitialisationMotDePasse.tsx`
- `site/backend/src/test/java/com/isaat/site/service/JetonMotDePasseServiceTest.java`

# Audit du 2026-12-15-04

## Agent
Claude Code

## Sujet
Essai du site — amélioration de la présentation (images, contenu de démonstration)

## Tâches réalisées
- Retour de l'utilisateur : interface non présentable, contenu de test
  insuffisant, aucune image.
- Images : illustrations SVG créées localement dans `site/frontend/public/images/`
  (logo, bandeau d'accueil, une couverture par type de publication, une image par
  département). Aucune image externe ni photo réelle : à remplacer par les
  visuels de l'école.
- Interface : accueil avec bandeau illustré, départements et dernières
  publications en cartes avec image, bandeaux de titre sur les pages
  intérieures, pied de page avec coordonnées, en-tête fixe, fiches formation
  avec encart d'informations, espace étudiant en cartes, favicon.
- Contenu de démonstration : migration `V2` réécrite (4 formations avec
  programmes détaillés, 7 publications dont 1 brouillon, 6 questions de FAQ) ;
  présentation et coordonnées de l'école dans `application.yml`. Le compte
  étudiant de démonstration est rattaché à la licence en génie logiciel.
- La base de développement a été recréée (volume `site_isaat_pg_data`
  supprimé) car la migration `V2` modifiée n'est plus conforme à son checksum.
  Le conteneur `isaat_pg` est dédié à ce site ; les autres conteneurs
  PostgreSQL de la machine n'ont pas été touchés.

## Vérifications
- `npm run build` : réussi.
- Parcours navigateur automatisé (Chromium via playwright-core, script hors
  dépôt) : pages publiques, filtre par type, recherche, redirection vers la
  connexion, erreurs de formulaire, mauvais mot de passe, espace étudiant
  (notes, PDF), refus d'accès admin à l'étudiant, changement de langue,
  déconnexion, administration (création, suppression, FAQ, dépôt de PDF) :
  tout passe.
- Revue visuelle des captures : accueil, formations, espace étudiant,
  administration. Les pages publications, FAQ et connexion n'ont pas été
  revues visuellement après les changements.

## Défauts corrigés
- Après déconnexion depuis une page protégée, la connexion suivante renvoyait
  vers une page interdite à ce rôle : la destination mémorisée n'est plus
  utilisée si le rôle ne la permet pas.
- Doublon d'identifiant `contenu` (zone principale et champ du formulaire
  de publication) : champ renommé.
- Tableau d'administration des publications : colonnes sans espacement.

## Points restant à traiter
- Remplacer les illustrations et textes par ceux de l'école.
- Aucun test automatisé de l'interface dans le dépôt ; contrôles
  d'accessibilité (lecteur d'écran, contraste mesuré) non réalisés.

## Fichiers concernés
- `site/frontend/public/images/*.svg`
- `site/frontend/src/{images.ts,components/EnTete.tsx,components/Layout.tsx,index.css,i18n.ts}`
- `site/frontend/src/pages/*.tsx`, `site/frontend/src/admin/AdminPublications.tsx`
- `site/backend/src/main/resources/db/migration/V2__donnees_demonstration.sql`
- `site/backend/src/main/resources/application.yml`
- `site/backend/src/main/java/com/isaat/site/service/DonneesDemo.java`

# Audit du 2026-12-15-05

## Agent
Claude Code

## Sujet
Essai du site — refonte de l'interface, ports dans `.env.local`, notes simulées

## Tâches réalisées
- Retour de l'utilisateur : l'interface (surtout l'administration) n'est pas
  assez moderne ni ergonomique.
- Interface : en-tête blanc fixe avec recherche en pilule, sélecteur de langue,
  menu mobile ; administration en barre latérale (onglets sur mobile) avec
  icônes ; tableaux restylés (en-têtes, survol, défilement horizontal), badges
  d'état, boutons et champs refaits, messages de retour en bandeaux colorés ;
  bandeau d'accueil assombri sur mobile pour la lisibilité.
- Défaut corrigé : la cellule d'actions du tableau des publications utilisait
  `display: flex`, ce qui cassait la mise en page du tableau.
- Ports : `site/.env.example` (valeurs par défaut) et `site/.env.local` (non
  versionné, ignoré par `.gitignore`). Lus par Docker Compose
  (`--env-file`), par l'API (`spring.config.import` sur `.env.local`) et par Vite
  (`loadEnv`). Plus aucun port par défaut dans `application.yml` ni dans
  `vite.config.ts`. Script `site/dev.sh` (db, api, front, stop). `README.md` mis
  à jour.

## Vérifications
- Ports : essai avec `API_PORT=8095` et `SITE_PORT=5180` dans `.env.local` : l'API
  écoute sur 8095, Vite sur 5180, le proxy `/api` et l'URL du simulateur de notes
  suivent. Le port 8090 testé en premier était déjà occupé par un autre service de
  la machine. Valeurs par défaut rétablies ensuite.
- Parcours navigateur automatisé complet (connexion, espace, administration) : passe.
- Captures revues : administration (1100 px et 390 px), accueil mobile.

## Points restant à traiter
- Les ports de PostgreSQL et Mailpit changent via `.env.local` seulement si les
  conteneurs sont relancés avec `./dev.sh db`.
- Sur mobile, les actions du tableau des publications demandent un défilement
  horizontal ; une présentation en cartes serait plus confortable.

## Fichiers concernés
- `site/.env.example`, `site/dev.sh`, `site/docker-compose.yml`
- `site/backend/src/main/resources/application.yml`, `site/frontend/vite.config.ts`
- `site/frontend/src/{index.css,components/*,admin/*,pages/Accueil.tsx}`
- `README.md`

# Audit du 2026-12-15-06

## Agent
Claude Code

## Sujet
Essai du site — retrait du blocage temporaire après échecs de connexion

## Tâches réalisées
- Décision de l'utilisateur : le verrouillage du compte après 3 échecs de
  connexion est abandonné.
- `AuthController` : plus de compteur, de blocage ni de code `COMPTE_BLOQUE` (423) ;
  une erreur d'identifiants renvoie toujours 401. La méthode n'a plus besoin de
  transaction en écriture.
- `Utilisateur` : champs `echecsConnexion` et `bloqueJusqua` retirés.
- Migration `V4__retrait_blocage_connexion.sql` : suppression des colonnes
  `echecs_connexion` et `bloque_jusqua` (la migration `V1` n'est pas modifiée,
  pour garder son checksum).
- Message `COMPTE_BLOQUE` retiré de `i18n.ts` (français et anglais).

## Vérifications
- `mvn package` (tests unitaires) : réussi.
- Instance temporaire sur une base vierge `isaat_v4` (supprimée ensuite) : les
  4 migrations s'appliquent, 5 mots de passe faux de suite donnent 5 fois 401, puis
  le bon mot de passe donne 200. Les colonnes ont bien disparu de la table.
- La base de développement `isaat` n'a pas été migrée : l'instance en cours reste
  sur l'ancien jar. La migration V4 s'appliquera au prochain démarrage du nouveau
  jar.

## Points restant à traiter
- Sans blocage, rien ne limite les essais de mots de passe : à compenser plus tard
  si besoin (limitation de débit au niveau du serveur web, par exemple).

## Fichiers concernés
- `site/backend/src/main/java/com/isaat/site/api/AuthController.java`
- `site/backend/src/main/java/com/isaat/site/domain/Utilisateur.java`
- `site/backend/src/main/resources/db/migration/V4__retrait_blocage_connexion.sql`
- `site/frontend/src/i18n.ts`
