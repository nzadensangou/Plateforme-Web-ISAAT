# Cas d'utilisation

Recensement établi à partir du diagramme de classes métier simplifié
(`../classe_metier/`) et des décisions consignées dans
`.agents/diagramme-classes-metier/` et `.agents/cas-d-utilisation/`.

Diagramme : `diagramme_cas_dutilisation.drawio.svg`.
Descriptions textuelles : `descriptions textuelles/descriptions-textuelles.tex` (document LaTeX à compiler), qui assemble un module par cas dans `descriptions textuelles/cas/`.
Séquences : `../sequence_systeme/` et `../sequence_technique/`, un fichier `<cas>.drawio.svg` par cas, nommé comme le module de `descriptions textuelles/cas/`.

## Acteurs

| Acteur | Description |
|---|---|
| Visiteur | Toute personne, sans compte : parent, futur bachelier, candidat |
| Étudiant | Visiteur doté d'un compte propre au site et d'un matricule. Il peut faire tout ce que fait un visiteur |
| Administrateur | Personnel de l'école avec un compte. Un seul rôle, sans niveaux de droits. Il peut aussi faire tout ce que fait un visiteur |
| Système de notes | Acteur secondaire : autre système, interrogé en lecture seule avec le matricule |

## Cas d'utilisation

| Acteur | Cas d'utilisation | Détail |
|---|---|---|
| Visiteur | Consulter la présentation de l'école | Nom, adresse, contacts (configuration du site) |
| Visiteur | Consulter l'offre de formation | Départements, fiches, conditions d'admission, frais, informations pour s'inscrire |
| Visiteur | Consulter les publications | Liste filtrée par type, lecture d'une publication |
| Visiteur | Consulter la FAQ | |
| Visiteur | Choisir la langue | Français ou anglais |
| Visiteur | Rechercher | Dans les formations et les publications |
| Étudiant | Se connecter | |
| Étudiant | Se déconnecter | |
| Étudiant | Consulter ses notes | Interroge le système de notes avec le matricule |
| Étudiant | Consulter son emploi du temps | PDF de sa formation |
| Étudiant, administrateur | Changer ou réinitialiser son mot de passe | |
| Administrateur | Se connecter | |
| Administrateur | Gérer les publications | Créer, modifier, supprimer, choisir le type, passer de brouillon à publié |
| Administrateur | Gérer la FAQ | Ajouter, modifier, supprimer une question |
| Administrateur | Mettre à jour l'emploi du temps | Remplacer le PDF d'une formation |
| Administrateur | Gérer l'offre de formation | Créer, modifier, supprimer les départements et les formations |
| Administrateur | Gérer les comptes étudiants | Créer et désactiver un compte, avec le matricule ; pas d'auto-inscription |
| Système de notes | Fournir les notes d'un étudiant | À partir de son matricule |

« Consulter ses notes » inclut « Fournir les notes d'un étudiant ». « Consulter ses
notes » et « Consulter son emploi du temps » incluent « Se connecter ». Les cas de
l'administrateur supposent qu'il soit connecté.

« Se connecter » est dessiné deux fois (étudiant et administrateur) mais décrit une
seule fois, dans `cas/se-connecter.tex`.

## Cas écartés

Présents dans l'ancien diagramme ou l'ancien README, retirés par décision de
l'utilisateur :

- saisir, valider, verrouiller ou tracer une note ;
- se préinscrire ;
- déposer ou traiter une requête de contact ;
- s'abonner à la newsletter ;
- consulter l'annuaire des alumni ou des témoignages ;
- consulter une page de partenaires, publier une offre en tant qu'entreprise ;
- consulter les laboratoires de recherche ;
- télécharger un document ou une brochure ;
- consulter le détail d'un cours ou d'une séance ;
- tableau de bord et liens Moodle, en tant que cas : le tableau de bord n'est que la
  page qui regroupe « Consulter ses notes » et « Consulter son emploi du temps » ;
- contacter l'école par formulaire ou par email (les coordonnées restent dans
  « Consulter la présentation de l'école ») ;
- modifier la configuration du site depuis le site : les informations de l'école
  sont dans un fichier de configuration, modifié par l'équipe.
