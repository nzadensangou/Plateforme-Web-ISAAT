# Audit du 2026-12-15

## Agent
Claude Code (claude-sonnet-5-5)

## Sujet
Diagrammes de séquence — `.agents/diagrammes-de-sequence/`

Voir aussi `.agents/cas-d-utilisation/`, dont les descriptions textuelles servent de
source à ces diagrammes.

## Tâches réalisées
- Création, à la demande de l'utilisateur, d'un diagramme de séquence système et d'un
  diagramme de séquence technique pour chaque cas d'utilisation, dans deux dossiers
  séparés :
  - `diagrammes/sequence_systeme/` : 17 fichiers ;
  - `diagrammes/sequence_technique/` : 17 fichiers.
- Format : `<cas>.drawio.svg`, SVG draw.io éditable (diagramme embarqué non compressé),
  fond blanc. Le nom du fichier reprend celui du module de
  `descriptions textuelles/cas/`.
- Fichiers à plat dans chaque dossier, sans sous-dossier par cas : un seul fichier par
  cas, contrairement au rapport de référence qui garde aussi un PNG.
- Le dossier `sequence_systeme/` et `sequence_technique/` existaient déjà, vides.

## Décisions et résultats
- Convention reprise du rapport de référence (`/media/e_cesar/SSD 1TB/Shared/collab/3GI/projet_csi/rapport/`) :
  - séquence système : l'acteur et le système en boîte noire (`:Système`), le système
    de notes en acteur secondaire quand il intervient ;
  - séquence technique : acteur, `:Interface`, `:Contrôleur`, tables, services externes ;
  - cadre `sd : <cas>`, fragments `alt`, `opt`, `loop`, `break` avec leurs conditions.
- Chaque diagramme couvre le scénario nominal et les alternatifs principaux des
  descriptions textuelles.
- « Se connecter » n'a qu'un diagramme de chaque type, pour l'étudiant et
  l'administrateur (acteur « Utilisateur »), comme sa description.
- Choix techniques supposés dans les séquences techniques, tirés de
  `docs/pile-technologique.md` : API REST (`GET /api/...`), jeton JWT, Keycloak pour
  l'authentification, le changement de mot de passe et la désactivation des comptes,
  messagerie appelée par Keycloak, stockage de fichiers pour les PDF d'emploi du temps,
  notes lues dans le système de notes sans être stockées.
- Outil : générateur Python (hors dépôt, dans le dossier temporaire de la session),
  qui produit le dessin et le diagramme embarqué à partir d'une description des
  messages. Il n'a pas été ajouté au dépôt : pour modifier un diagramme, le faire
  dans draw.io.
- Validation : les 34 fichiers sont des SVG valides, et leur diagramme embarqué aussi ;
  4 rendus vérifiés dans Chromium après correction de l'espacement des fragments. Les
  30 autres n'ont pas été regardés un par un, et aucun n'a été ouvert dans draw.io.

## Points restant à traiter
- Les choix techniques ci-dessus dépendent de points ouverts : stockage des mots de
  passe (Keycloak ou `motDePasseHache`), service d'envoi d'email, mode d'accès au
  système de notes, stockage des PDF. Les séquences techniques sont à revoir quand
  ils seront tranchés (voir l'audit 2026-12-15-04 de `.agents/cas-d-utilisation/`).
- Dans les séquences techniques, le contrôleur vérifie le jeton localement : ce choix
  n'est pas dessiné.
- Les messages sont des noms d'opérations, sans les activations (barres) du rapport de
  référence.
- Intégrer ces diagrammes au document LaTeX : le SVG n'est pas utilisable directement
  par `\includegraphics`, il faudrait exporter en PNG ou en PDF.

## Fichiers concernés
- `diagrammes/sequence_systeme/*.drawio.svg`
- `diagrammes/sequence_technique/*.drawio.svg`
- `diagrammes/cas_dutilisation/liste-des-cas-d-utilisation.md`

# Audit du 2026-12-15-03

## Sujet
Compilation des diagrammes de séquence en un document unique.

## Tâches réalisées
- Assemblage des 17 diagrammes système (DSS) et des 17 diagrammes techniques
  (DST), dans cet ordre, en suivant l'ordre des cas d'utilisation.
- Création du document LaTeX
  `diagrammes/sequences-systeme-technique.tex`, avec table des matières.
- Rendu vectoriel des SVG en un PDF intermédiaire de 34 pages pour l'inclusion
  LaTeX.
- Compilation avec `cd diagrammes && latexmk -pdf -interaction=nonstopmode
  -halt-on-error -file-line-error sequences-systeme-technique.tex`.
- Vérification : PDF final de 36 pages, dont 34 pages de diagrammes A3 et
  34 entrées dans la table des matières.

## Fichiers concernés
- `diagrammes/sequences-systeme-technique.tex`
- `diagrammes/sequences-rendus.pdf`
- `diagrammes/sequences-systeme-technique.pdf`

# Audit du 2026-12-15-02

## Agent
Claude Code (claude-sonnet-5-5)

## Sujet
Diagrammes de séquence — `.agents/diagrammes-de-sequence/`

Cette entrée complète l'audit 2026-12-15 ci-dessus, sans le modifier : les séquences
techniques ne passent plus par Keycloak, retiré de la pile (voir
`.agents/pile-technologique/`).

## Tâches réalisées
- Régénération de 4 diagrammes de séquence technique : `se-connecter`,
  `se-deconnecter`, `changer-ou-reinitialiser-son-mot-de-passe`,
  `gerer-les-comptes-etudiants`. Les 13 autres n'ont pas été touchés.
- Correction d'un défaut d'affichage dans le générateur : un cadre contenant un
  autre cadre à appel interne dépassait son parent. Seul `se-connecter` était
  concerné et il a été régénéré.

## Décisions et résultats
- La connexion passe par `:Contrôleur` (`POST /api/auth/connexion`) et
  `:Table utilisateur` : recherche par email, vérification du hash, compteur
  d'échecs, cookie JWT.
- Le mot de passe oublié et la création de compte passent par un jeton à durée
  limitée stocké en base et un email envoyé par `:Messagerie`.
- Plus aucun diagramme ne mentionne Keycloak (vérifié par recherche dans les 34
  fichiers). Les messages des autres séquences techniques désignent déjà le jeton
  de façon générique (`(jeton)`) et restent valables.
- Validation : XML des 4 fichiers valide, rendu de `se-connecter` vérifié dans
  Chromium. Non ouverts dans draw.io.

## Points restant à traiter
- Les points ouverts de l'audit 2026-12-15 restent ouverts, sauf le stockage des mots
  de passe, résolu.
- Les 3 autres diagrammes régénérés n'ont pas été regardés dans un navigateur.

## Fichiers concernés
- `diagrammes/sequence_technique/se-connecter.drawio.svg`
- `diagrammes/sequence_technique/se-deconnecter.drawio.svg`
- `diagrammes/sequence_technique/changer-ou-reinitialiser-son-mot-de-passe.drawio.svg`
- `diagrammes/sequence_technique/gerer-les-comptes-etudiants.drawio.svg`
