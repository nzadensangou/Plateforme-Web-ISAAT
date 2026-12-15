# Audit du 2026-12-15

## Agent
Claude Code (claude-sonnet-5-5)

## Sujet
Diagramme de classes métier — `.agents/diagramme-classes-metier/`

Première entrée du sujet. Elle documente la simplification du diagramme de
classes métier, menée par questions successives à l'utilisateur
(`diagrammes/classe_metier/diagramme_classes_metier.drawio.svg`).

## Point de départ
Diagramme jugé trop surchargé : 26 classes, 29 relations, sur une seule page.
Il mélangeait pédagogie (Etablissement, Departement, Formation, Cours, Seance,
EmploiDuTemps, Note), comptes (Utilisateur et 4 sous-classes), contenus
(Publication et 5 sous-classes, Document, Temoignage, FAQ) et contacts
(Requete, Preinscription, AbonneNewsletter).

## Tâches réalisées
- Cadrage par questions : finalité du diagramme, puis, classe par classe, ce que
  le site fait réellement.
- Réécriture du diagramme : 26 classes ramenées à 8.
- Ajout de la relation `Administrateur —gère— FAQ` (1 vers 0..*), demandée par
  l'utilisateur.
- Allègement de `Publication` : retrait de `lieu` et `dateConcernee`.
- Création de ce dossier `.agents/` d'après celui de `../yow-painter/.agents/`
  (`README.md` copié tel quel).

## Décisions et résultats

Périmètre fixé par l'utilisateur : site vitrine, où l'étudiant peut consulter
ses notes.

| Sujet | Décision de l'utilisateur | Conséquence sur le modèle |
|---|---|---|
| Notes | Elles viennent d'un autre système, que le site interroge | `Note` retirée, ainsi que `Cours` ; les relations `saisit` et `valide` disparaissent |
| Connexion | Compte propre au site ; le matricule sert à interroger l'autre système | `Utilisateur` conservé ; `Etudiant` réduit à `matricule` |
| Alumni, entreprises | Ne se connectent pas | Plus d'héritage depuis `Utilisateur` |
| Personnel | Publie les contenus, un seul rôle admin | `PersonnelAdministratif` devient `Administrateur` (attribut `fonction`) |
| Requêtes de contact | À retirer | `Requete` supprimée, ainsi que `dépose` et `traite` |
| Emploi du temps | Un PDF par formation, mis à jour par l'admin, consultable dans l'espace étudiant | `Seance` supprimée ; `EmploiDuTemps` conservé avec `fichierPdf` et `dateMiseAJour` ; relation `Administrateur —met à jour→ EmploiDuTemps` |
| Publications | Une seule classe avec un champ `type` | Fusion de `Actualite`, `Communique`, `Evenement`, `Offre`, `InformationEtablissement` dans `Publication` |
| Préinscription | Le site donne seulement les informations pour s'inscrire | `Preinscription` supprimée |
| Newsletter | Supprimée | `AbonneNewsletter` supprimée |
| Alumni, témoignages | Pas d'annuaire ni de témoignages | `Alumni` et `Temoignage` supprimés |
| Entreprises partenaires | Pas de page partenaires | `EntreprisePartenaire` supprimée ; les offres passent par `Publication` |
| Documents | À retirer | `Document` supprimé |
| FAQ | Conservée | `FAQ` conservée, reliée à l'administrateur |
| Laboratoires | Supprimés | `Laboratoire` supprimé |
| Établissement | Unique | `Etablissement` n'est plus une classe (configuration du site) |
| Etudiant | Garde seulement matricule et formation | Relation `Etudiant —suit→ Formation` (0..* vers 1) |

Classes finales (8) : `Utilisateur` (abstraite), `Etudiant`, `Administrateur`,
`Publication` (`titre`, `contenu`, `datePublication`, `type`, `etat`), `FAQ`,
`Departement`, `Formation`, `EmploiDuTemps`.

Ajustements faits par l'utilisateur dans draw.io et conservés : positions des
classes, relation renommée « suit », multiplicités déplacées. Le fichier est
désormais un vrai SVG qui embarque le diagramme draw.io compressé.

## Points restant à traiter
- **Formation** : question posée, sans réponse. `programme`, `conditionsAdmission`
  et `fraisScolarite` sont des textes longs ; choix à faire entre les garder dans
  `Formation`, les sortir vers `Publication` (type « info »), ou en garder une
  partie. Piste de présentation : typer `niveau`, `duree`, `langue`.
- **Contradiction avec le dépôt** : le `README.md` du dépôt décrit encore des
  enseignants qui saisissent les notes, une administration qui les valide, des
  alumni et entreprises connectés, un annuaire, des offres et des événements. Les
  décisions ci-dessus s'en écartent ; à arbitrer et à mettre à jour.
- **Hypothèse non confirmée** : le PDF d'emploi du temps est remplacé à chaque mise
  à jour, donc `anneeAcademique` et `semestre` ont été retirés.
- **Relation `Formation —a pour— EmploiDuTemps`** : mise à 1 vers 0..1.
- **Fichier `.png`** : `diagramme_classes_metier.png` existe dans le dossier ; il
  n'a pas été examiné et peut ne plus correspondre au diagramme à jour.
- **Incident** : la première réécriture a écrasé l'ancienne version du diagramme,
  car `diagrammes/` n'était pas suivi par git. L'ancienne version n'est pas
  récupérable depuis le dépôt.
- Le fichier n'a pas été rouvert dans draw.io après mes modifications ; le tracé
  de la relation `gère` dans l'image SVG a été fait à la main et peut être
  légèrement décalé.

## Fichiers concernés
- `diagrammes/classe_metier/diagramme_classes_metier.drawio.svg`
- `diagrammes/classe_metier/diagramme_classes_metier.png` (non examiné)
- `.agents/README.md`
- `.agents/diagramme-classes-metier/diagramme-classes-metier.md`

# Audit du 2026-12-15-02

## Agent
Claude Code (claude-sonnet-5-5)

## Sujet
Diagramme de classes métier — `.agents/diagramme-classes-metier/`

Cette entrée complète l'audit du 2026-12-15 ci-dessus, sans le modifier. Elle
clôt le point « Formation » qui y restait ouvert.

## Tâches réalisées
- Aucune modification du diagramme.

## Décisions et résultats
- Formation : l'utilisateur a décidé de laisser le diagramme tel quel. `Formation`
  garde ses 7 champs (`nom`, `niveau`, `duree`, `langue`, `programme`,
  `conditionsAdmission`, `fraisScolarite`), sans changement de type ni de
  présentation.
- Le diagramme est considéré comme finalisé à 8 classes.

## Points restant à traiter
- Les autres points de l'audit du 2026-12-15 restent ouverts : README du dépôt en
  contradiction avec les décisions, fichier `.png` non examiné, validation de
  l'hypothèse sur l'emploi du temps, ouverture du fichier dans draw.io.

## Fichiers concernés
- `diagrammes/classe_metier/diagramme_classes_metier.drawio.svg` (inchangé)
- `.agents/diagramme-classes-metier/diagramme-classes-metier.md`

# Audit du 2026-12-15-03

## Agent
Claude Code (claude-sonnet-5-5)

## Sujet
Diagramme de classes métier — `.agents/diagramme-classes-metier/`

Cette entrée complète les audits 2026-12-15 et 2026-12-15-02 ci-dessus, sans les
modifier. Elle résout le point « contradiction avec le dépôt » de l'audit du
2026-12-15, pour le README seulement.

## Tâches réalisées
- Mise à jour de `README.md` d'après les décisions de l'audit du 2026-12-15 :
  3 profils au lieu de 5 (enseignants, alumni et entreprises retirés), notes
  consultées depuis un autre système, tableau des 8 classes, liste des fonctions
  écartées, arborescence complétée avec `.agents/` et `diagrammes/`.
- Création du recensement des cas d'utilisation (voir
  `.agents/cas-d-utilisation/cas-d-utilisation.md`).

## Décisions et résultats
- Le README n'annonce plus « branchement automatique au système de gestion
  existant » comme hors périmètre : la lecture des notes depuis l'autre système
  est désormais dans le périmètre, en lecture seule.
- L'exigence « note validée verrouillée, modifications tracées » est remplacée par
  « notes jamais conservées par le site ».
- Dans le README, la ligne « Contact » des visiteurs n'apparaît plus : seule la
  suppression de `Requete` a été décidée, pas le sort d'un éventuel formulaire.

## Points restant à traiter
- `docs/pile-technologique.md` n'a pas été modifié et contredit les décisions :
  rôles « étudiant, enseignant, administration, alumni, entreprise », notes
  verrouillées après validation, module enseignant, formulaire de contact.
- Le README conserve les technologies (Keycloak, Redis, etc.) sans les avoir
  réexaminées au regard du périmètre réduit.
- Les cas d'utilisation de recherche, de tableau de bord et de Moodle, annoncés par
  l'ancien README, ne sont plus dans le README et restent à confirmer.

## Fichiers concernés
- `README.md`
- `diagrammes/cas_dutilisation/liste-des-cas-d-utilisation.md`
- `.agents/diagramme-classes-metier/diagramme-classes-metier.md`

# Audit du 2026-12-15-04

## Agent
Claude Code (claude-sonnet-5-5)

## Sujet
Diagramme de classes métier — `.agents/diagramme-classes-metier/`

Cette entrée complète les audits ci-dessus, sans les modifier. Elle résout le point
« `docs/pile-technologique.md` contredit les décisions » de l'audit 2026-12-15-03.

## Tâches réalisées
- Mise à jour de `docs/pile-technologique.md` d'après les décisions du sujet.

## Décisions et résultats
- Rôles Keycloak réduits à étudiant et administrateur ; pas d'auto-inscription.
- Plus de notes stockées : historique et verrouillage des notes supprimés ;
  connecteur de lecture seule vers le système de notes, avec délai maximal et
  message d'erreur ; jamais de notes dans Redis.
- Modules, formulaires et exemples d'interface alignés sur le périmètre : publication,
  FAQ, emploi du temps, compte ; plus de requêtes, de formulaire de contact, de
  brochures, d'enseignant, d'alumni ni d'entreprise.
- Deux lignes ajoutées au tableau des vérifications (accès aux notes, panne du
  système de notes).
- La pile technique elle-même (Next.js, Spring Boot, PostgreSQL, Keycloak, Redis...)
  n'a pas été remise en cause.

## Points restant à traiter
- Ajoutés à la section « Points à confirmer » de `docs/pile-technologique.md` :
  système de notes, stockage des mots de passe (Keycloak ou `motDePasseHache`),
  envoi d'email, stockage des PDF, langue des contenus.
- Keycloak et Redis restent peut-être trop lourds pour un site vitrine aussi réduit ;
  non examiné.

## Fichiers concernés
- `docs/pile-technologique.md`
