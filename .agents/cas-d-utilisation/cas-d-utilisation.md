# Audit du 2026-12-15

## Agent
Claude Code (claude-sonnet-5-5)

## Sujet
Cas d'utilisation — `.agents/cas-d-utilisation/`

Voir aussi l'historique du sujet `.agents/diagramme-classes-metier/`, dont les
décisions servent de base à ce recensement.

## Tâches réalisées
- Recensement des cas d'utilisation dans
  `diagrammes/cas_dutilisation/liste-des-cas-d-utilisation.md`.

## Décisions et résultats
- 4 acteurs : visiteur, étudiant, administrateur, et le système de notes en acteur
  secondaire.
- 20 cas confirmés : UC01-UC09 (visiteur), UC10-UC13 (étudiant), UC14-UC19
  (administrateur), UC20 (système de notes).
- 7 cas à confirmer (UC21-UC27), non tranchés par l'utilisateur.
- Cas écartés listés pour mémoire, d'après les suppressions du diagramme.
- Aucun diagramme UML de cas d'utilisation n'a été dessiné, et le dossier
  `descriptions textuelles` est resté vide : seule la liste a été produite.

## Points restant à traiter
- Faire trancher les cas UC21 à UC27 par l'utilisateur.
- Dessiner le diagramme de cas d'utilisation, puis écrire les descriptions
  textuelles.
- Les acteurs « étudiant hérite de visiteur » et les relations `include` sont des
  choix de présentation de ma part, à valider.

## Fichiers concernés
- `diagrammes/cas_dutilisation/liste-des-cas-d-utilisation.md`

# Audit du 2026-12-15-02

## Agent
Claude Code (claude-sonnet-5-5)

## Sujet
Cas d'utilisation — `.agents/cas-d-utilisation/`

Cette entrée corrige l'audit du 2026-12-15 ci-dessus, sans le modifier : la
numérotation et le décompte y sont remplacés par ceux-ci.

## Tâches réalisées
- Condensation de la liste, à la demande de l'utilisateur, qui trouvait trop
  nombreux les cas « Consulter ... » : un seul tableau, avec une colonne de détail.

## Décisions et résultats
- Les 9 cas du visiteur passent à 5 : l'offre de formation (départements, fiches,
  conditions, frais, inscription) et les publications (liste, filtre, lecture)
  sont chacune un cas.
- Les 4 cas de gestion des publications et de la FAQ passent à 2 (UC11, UC12).
- Au total, 14 cas confirmés (UC01-UC14) au lieu de 20, et 7 cas à confirmer
  (UC15-UC21) au lieu de UC21-UC27. Le contenu est inchangé.

## Points restant à traiter
- Les points de l'audit du 2026-12-15 restent ouverts, avec la nouvelle numérotation.

## Fichiers concernés
- `diagrammes/cas_dutilisation/liste-des-cas-d-utilisation.md`

# Audit du 2026-12-15-03

## Agent
Claude Code (claude-sonnet-5-5)

## Sujet
Cas d'utilisation — `.agents/cas-d-utilisation/`

Cette entrée complète les audits ci-dessus, sans les modifier : elle tranche les
7 cas « à confirmer » et ajoute le diagramme.

## Tâches réalisées
- Application, telle quelle, de la proposition faite à l'utilisateur pour UC15 à
  UC21.
- Création du diagramme de cas d'utilisation sur fond blanc :
  `diagrammes/cas_dutilisation/diagramme_cas_dutilisation.drawio.svg`.
- Mise à jour de la liste et du `README.md`.

## Décisions et résultats
- Gardés (UC15 à UC18) : gérer l'offre de formation (administrateur) ; gérer les
  comptes étudiants (administrateur, sans auto-inscription) ; rechercher (visiteur,
  sur les formations et les publications) ; changer ou réinitialiser son mot de
  passe (étudiant et administrateur).
- Écartés : tableau de bord et liens Moodle en tant que cas ; contacter l'école ;
  modifier la configuration du site depuis le site (fichier de configuration
  modifié par l'équipe).
- Au total 18 cas, numérotés UC01 à UC18. Les numéros UC19 à UC21 de l'audit du
  2026-12-15-02 ne sont plus utilisés.
- Diagramme : 4 acteurs (Étudiant généralise Visiteur), 18 cas dans la frontière
  « Site vitrine de l'ISAAT », relations include UC08→UC06, UC09→UC06 et UC08→UC14,
  note indiquant que les cas de l'administrateur supposent UC10. Le diagramme est
  un SVG draw.io (diagramme embarqué non compressé, `background="#ffffff"`).
- Validation : XML du SVG et du diagramme embarqué analysés sans erreur ; rendu
  vérifié dans Chromium. Le fichier n'a pas été ouvert dans draw.io.

## Points restant à traiter
- Écrire les descriptions textuelles (dossier `descriptions textuelles`, vide).
- Ouvrir le diagramme dans draw.io : le tracé des flèches peut y être recalculé.
- `docs/pile-technologique.md` contredit encore les décisions (voir l'audit
  2026-12-15-03 de `.agents/diagramme-classes-metier/`).

## Fichiers concernés
- `diagrammes/cas_dutilisation/diagramme_cas_dutilisation.drawio.svg`
- `diagrammes/cas_dutilisation/liste-des-cas-d-utilisation.md`
- `README.md`

# Audit du 2026-12-15-04

## Agent
Claude Code (claude-sonnet-5-5)

## Sujet
Cas d'utilisation — `.agents/cas-d-utilisation/`

Cette entrée complète les audits ci-dessus, sans les modifier : les identifiants
UC01 à UC18 qu'ils utilisent n'existent plus.

## Tâches réalisées
- Suppression des identifiants UC# dans le diagramme (étiquettes et note) et dans
  `liste-des-cas-d-utilisation.md`, à la demande de l'utilisateur. Les cas se
  désignent maintenant par leur nom.
- Rédaction des descriptions textuelles : 17 fichiers dans
  `diagrammes/cas_dutilisation/descriptions textuelles/`, un par cas, avec acteurs,
  objectif, préconditions, scénario nominal, alternatives et erreurs,
  postconditions, classes concernées, règles et points ouverts.
- Mise à jour de `docs/pile-technologique.md` (voir l'audit 2026-12-15-04 de
  `.agents/diagramme-classes-metier/`).

## Décisions et résultats
- « Se connecter » est dessiné deux fois (étudiant, administrateur) mais décrit une
  seule fois, dans `se-connecter.md`, d'où 17 fichiers pour 18 cas.
- Les scénarios, erreurs et règles qui ne viennent pas d'une décision de
  l'utilisateur sont des hypothèses de ma part, signalées « hypothèse » dans les
  fichiers : identifiant de connexion par email, date de publication fixée à la
  publication, un seul PDF sans historique, suppression d'une formation refusée si
  des étudiants y sont rattachés.
- Diagramme revérifié : SVG et diagramme embarqué analysés sans erreur, rendu vu dans
  Chromium. Non ouvert dans draw.io.

## Points restant à traiter
Rassemblés ici depuis les sections « Points ouverts » des descriptions :
- Système de notes : mode d'accès, format, authentification, délai maximal.
- Langue des contenus saisis : interface seule ou contenus bilingues ?
- Création en masse des comptes étudiants ; création des comptes administrateur.
- Envoi d'email (mot de passe, création de compte) : service de messagerie absent.
- Taille maximale et stockage des PDF d'emploi du temps.
- Relation `Administrateur` — `Formation`/`Departement` absente du diagramme de
  classes, alors que le cas « Gérer l'offre de formation » existe.
- Stockage des mots de passe : `motDePasseHache` (diagramme de classes) ou Keycloak.

## Fichiers concernés
- `diagrammes/cas_dutilisation/diagramme_cas_dutilisation.drawio.svg`
- `diagrammes/cas_dutilisation/liste-des-cas-d-utilisation.md`
- `diagrammes/cas_dutilisation/descriptions textuelles/*.md`
- `docs/pile-technologique.md`

# Audit du 2026-12-15-05

## Agent
Claude Code (claude-sonnet-5-5)

## Sujet
Cas d'utilisation — `.agents/cas-d-utilisation/`

Cette entrée complète l'audit 2026-12-15-04, sans le modifier : les descriptions
textuelles qu'il situe en `.md` sont maintenant en LaTeX.

## Tâches réalisées
- Conversion des 17 descriptions textuelles de Markdown en LaTeX, à la demande de
  l'utilisateur, qui compile avec LaTeX Workshop et TeX Live.
- Organisation en modules : `descriptions textuelles/descriptions-textuelles.tex`
  (préambule, introduction, table des matières, regroupement par acteur) assemble
  17 modules `descriptions textuelles/cas/<cas>.tex` par `\input`.
- Suppression des 17 anciens fichiers `.md`, devenus doublons.
- Mise à jour de `liste-des-cas-d-utilisation.md` pour pointer vers les `.tex`.

## Décisions et résultats
- Le contenu est inchangé ; seule la forme l'est. Le document est regroupé en
  sections par acteur : visiteur, étudiant et administrateur (connexion, mot de
  passe), étudiant, administrateur, système de notes.
- Les chemins des modules sont relatifs et sans espace (`cas/...`), car le dossier
  parent `descriptions textuelles` contient une espace.
- Validation : compilation avec `latexmk -pdf` (TeX Live 2026), dossier de sortie
  séparé, 13 pages, sans erreur ni avertissement ; rendu de deux pages vérifié. Les
  fichiers de compilation n'ont pas été créés dans le dépôt.

## Points restant à traiter
- Les points ouverts de l'audit 2026-12-15-04 restent ouverts.
- Les fichiers auxiliaires (`.aux`, `.log`, `.pdf`...) que LaTeX Workshop crée à
  côté des sources ne sont pas exclus de git : prévoir un `.gitignore` ou un dossier
  de sortie.

## Fichiers concernés
- `diagrammes/cas_dutilisation/descriptions textuelles/descriptions-textuelles.tex`
- `diagrammes/cas_dutilisation/descriptions textuelles/cas/*.tex`
- `diagrammes/cas_dutilisation/liste-des-cas-d-utilisation.md`

# Audit du 2026-12-15-06

## Agent
Claude Code (claude-sonnet-5-5)

## Sujet
Cas d'utilisation — `.agents/cas-d-utilisation/`

Cette entrée complète les audits ci-dessus, sans les modifier : elle remplace
« Étudiant généralise Visiteur » (audit 2026-12-15-03) par « Étudiant et
Administrateur généralisent Visiteur ».

## Tâches réalisées
- Ajout, à la demande de l'utilisateur, de l'héritage `Administrateur` → `Visiteur`
  dans le diagramme. Le trait contourne le cadre du système par le bas (il traverse
  tout le diagramme sinon) ; la page passe de 960 à 990 pixels de haut.
- Répercussion dans `liste-des-cas-d-utilisation.md`, dans l'introduction et les
  modules `.tex` des cas du visiteur, et dans `README.md`.
- Lecture de la section « Descriptions textuelles des cas d'utilisations » du
  rapport de référence `/media/e_cesar/SSD 1TB/Shared/collab/3GI/projet_csi/rapport/rapport.tex`
  (lignes 593 à 1095) pour la structure à adopter. Rien n'a encore été restructuré :
  l'utilisateur a indiqué qu'on y reviendrait plus tard.

## Décisions et résultats
- Structure du rapport de référence, relevée pour la reprise :
  - section « Descriptions textuelles des cas d'utilisations » ouverte par un
    « Rappel » d'une phrase sur ce qu'est une fiche ;
  - une `\subsection` par cas, puis une fiche encadrée de filets horizontaux
    (`\rule`) : champs Nom, Objectif / Brève description, Acteurs, Préconditions,
    en tableau à deux colonnes (macro `\ucfield`), puis « Scénario nominal »
    (liste numérotée), « Scénario alternatif » et Post-conditions ;
  - les alternatifs sont rattachés à une étape du nominal (`3a.`, `4b.`), avec une
    suite en italique : « Retour à l'étape 2 » ou « Fin du cas d'utilisation » ;
  - pas de champs « Règles », « Classes concernées » ni « Points ouverts » ;
  - cette section vient après le diagramme de cas d'utilisation, sa
    « Contexte et justification » et son « Importance de ce diagramme dans ce projet ».
- Diagramme revérifié : SVG et diagramme embarqué sans erreur, rendu vu dans
  Chromium.

## Points restant à traiter
- Restructurer les descriptions textuelles sur le modèle ci-dessus : fiche encadrée,
  alternatifs rattachés aux étapes avec leur suite, et décider où vont les règles,
  les classes concernées et les points ouverts.
- Les points ouverts de l'audit 2026-12-15-04 restent ouverts.

## Fichiers concernés
- `diagrammes/cas_dutilisation/diagramme_cas_dutilisation.drawio.svg`
- `diagrammes/cas_dutilisation/liste-des-cas-d-utilisation.md`
- `diagrammes/cas_dutilisation/descriptions textuelles/descriptions-textuelles.tex`
- `diagrammes/cas_dutilisation/descriptions textuelles/cas/*.tex`
- `README.md`

# Audit du 2026-12-15-07

## Agent
Claude Code (claude-sonnet-5-5)

## Sujet
Cas d'utilisation — `.agents/cas-d-utilisation/`

Cette entrée complète l'audit 2026-12-15-06, sans le modifier : elle exécute la
restructuration des descriptions textuelles qu'il laissait à faire.

## Tâches réalisées
- Réécriture des 17 modules `descriptions textuelles/cas/*.tex` et du fichier
  principal sur le modèle du rapport de référence, à la demande de l'utilisateur :
  fiche encadrée par des filets (Nom, Objectif / Brève description, Acteurs,
  Préconditions), Scénario nominal, Scénario alternatif, Post-conditions.
- Scénarios alternatifs rattachés aux étapes du nominal (`2a.`, `4a.`...), chacun
  suivi de sa suite en italique : « Retour à l'étape N du scénario nominal. », « Fin
  du cas d'utilisation. » ou « Fin du cas d'utilisation (erreur). ».
- Fichier principal : `\section` « Descriptions textuelles des cas d'utilisation »,
  « Rappel », puis un `\input` par cas. Le regroupement par acteur et l'introduction
  avec le tableau des acteurs ont été retirés, car absents du modèle.

## Décisions et résultats
- Suppression, sur décision de l'utilisateur, des champs « Règles », « Classes
  concernées » et « Points ouverts ». Les règles utiles ont été replacées dans les
  étapes ou les objectifs : le site n'inscrit personne ; les brouillons ne sont
  jamais visibles ; les notes ne sont pas conservées ; le matricule vient du compte ;
  seul l'administrateur crée les comptes.
- Le mot « hypothèse » a disparu des fiches. Les hypothèses de rédaction sont
  celles-ci : connexion par email ; un seul PDF d'emploi du temps sans historique ;
  suppression d'un département ou d'une formation refusée tant qu'ils ont des
  formations ou des étudiants ; confirmation avant suppression d'une publication ou
  d'une question ; blocage temporaire après plusieurs échecs de connexion.
- Les points ouverts n'existent plus que dans l'audit 2026-12-15-04 ci-dessus
  (système de notes, langue des contenus, création en masse des comptes, envoi
  d'email, stockage et taille des PDF, relation `Administrateur` — `Formation`,
  stockage des mots de passe).
- Le cas « Se connecter » reste décrit une seule fois, pour l'étudiant et
  l'administrateur.
- Validation : compilation `latexmk -pdf` (TeX Live 2026) sans erreur ni avertissement,
  15 pages, rendu d'une page vérifié.

## Points restant à traiter
- Les points ouverts de l'audit 2026-12-15-04 restent ouverts.
- Certaines fiches sont coupées par un saut de page, comme dans le rapport de
  référence ; rien n'a été fait pour l'éviter.

## Fichiers concernés
- `diagrammes/cas_dutilisation/descriptions textuelles/descriptions-textuelles.tex`
- `diagrammes/cas_dutilisation/descriptions textuelles/cas/*.tex`
