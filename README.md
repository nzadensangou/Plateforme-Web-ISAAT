# Plateforme-Web-ISAAT

Plateforme web unifiée et bilingue pour une école supérieure : une vitrine publique pour informer, et un espace sécurisé où l'étudiant consulte son emploi du temps et ses notes.

Projet de l'unité d'enseignement **IHM** — École Nationale Supérieure Polytechnique de Yaoundé, département de génie informatique, 4GI, groupe 5.
Maître d'ouvrage : **Pr. BATCHAKUI** — année académique 2026 / 2027.

## Contexte

Au Cameroun, les informations sur les écoles supérieures (concours, filières, frais) sont souvent dispersées, tardives ou enfermées dans des PDF lourds. Dans l'établissement, les emplois du temps et les notes passent par des canaux éparpillés.

La plateforme répond à trois besoins :

- centraliser l'information ;
- valoriser l'offre de formation et rendre les conditions d'admission compréhensibles ;
- donner à chaque étudiant un accès simple à son emploi du temps et à ses notes.

## Profils et fonctionnalités

Le site est une **vitrine** : il informe, il ne gère pas la scolarité. Il comporte trois profils.

| Profil | Accès | Fonctionnalités |
|---|---|---|
| Visiteurs, parents, futurs bacheliers | Libre | Présentation de l'école, formations par département, conditions d'admission et frais, informations pour s'inscrire, publications (actualités, communiqués, événements, offres, informations), FAQ, recherche, choix de la langue |
| Étudiants | Connecté (compte propre au site) | Consultation de ses notes, emploi du temps de sa formation (PDF), changement du mot de passe, et tout ce que font les visiteurs |
| Administration | Connecté, un seul rôle administrateur | Gestion des publications (brouillon ou publié), de la FAQ, des départements et formations, des comptes étudiants, mise à jour du PDF d'emploi du temps de chaque formation, et tout ce que font les visiteurs |

Précisions :

- **Notes :** elles viennent d'un autre système. Le site ne les stocke pas : il interroge ce système avec le matricule de l'étudiant et affiche le résultat. Personne ne saisit ni ne valide de note sur le site.
- **Publications :** une seule notion, distinguée par un champ `type` (actualité, communiqué, événement, offre, information). L'administrateur choisit le type pour séparer les rubriques.
- **Inscription :** le site donne les informations pour s'inscrire. Il n'inscrit ni ne préinscrit personne.
- **Comptes :** seuls les étudiants et l'administration ont un compte. L'administrateur crée les comptes étudiants, il n'y a pas d'auto-inscription. Les enseignants, les alumni et les entreprises n'en ont pas.

## Modèle métier

Le diagramme de classes est dans `diagrammes/classe_metier/`. Il compte 8 classes :

| Classe | Rôle |
|---|---|
| `Utilisateur` (abstraite) | Compte : nom, prénom, email, mot de passe haché, langue préférée, actif |
| `Etudiant` | Utilisateur identifié par son matricule, inscrit à une formation |
| `Administrateur` | Utilisateur qui publie et met à jour les contenus |
| `Departement` | Regroupe des formations |
| `Formation` | Fiche : niveau, durée, langue, programme, conditions d'admission, frais |
| `EmploiDuTemps` | PDF de la formation et sa date de mise à jour |
| `Publication` | Contenu publié : titre, contenu, date, type, état |
| `FAQ` | Question, réponse, thème |

L'établissement étant unique, ses informations (nom, adresse, contacts) sont dans un fichier de configuration modifié par l'équipe, et non une classe.

Les 18 cas d'utilisation sont recensés dans `diagrammes/cas_dutilisation/liste-des-cas-d-utilisation.md` et dessinés dans `diagrammes/cas_dutilisation/diagramme_cas_dutilisation.drawio.svg`.

## Technologies

| Besoin | Outil |
|---|---|
| Front-end | React, TypeScript, Vite, Tailwind CSS |
| Back-end (API) | Spring Boot |
| Base de données | PostgreSQL, Flyway |
| Authentification et rôles | Spring Security, JWT |
| Conteneurs | Docker, Docker Compose |
| Intégration et déploiement | à confirmer (GitLab CI/CD ou GitHub Actions) |
| Conception | Figma, draw.io |
| Vérification | JUnit, build TypeScript/Vite, parcours manuels dans le navigateur |

## État de la version d'essai

Le prototype exécutable se trouve dans `site/`. Il inclut la vitrine publique,
la recherche, l'espace étudiant (notes de démonstration et emploi du temps PDF),
les écrans d'administration (publications, FAQ, emplois du temps, départements,
formations et comptes étudiants), ainsi que la demande et la consommation d'un
lien de réinitialisation de mot de passe.

Les contenus et coordonnées de l'école restent des exemples. Les notes utilisent
le simulateur local par défaut. Les courriels d'invitation et de réinitialisation
sont capturés localement par Mailpit ; aucun service d'envoi réel n'est configuré.

## Démarrer en local

La procédure complète (prérequis, configuration des ports, comptes de démonstration,
dépannage) est dans [site/README.md](site/README.md).

## Exigences de qualité

- **Rapidité :** pages de moins de 1,5 Mo, ouvertes en moins de 3 secondes en 3G.
- **Mobile d'abord :** conception pensée pour le téléphone, Android en priorité.
- **Ergonomie :** tâches principales en 3 clics au plus.
- **Accessibilité :** WCAG 2.2 niveau AA.
- **Sécurité :** HTTPS, mots de passe protégés, accès limités selon le rôle.
- **Notes :** affichées uniquement à l'étudiant concerné, jamais conservées par le site.
- **Conservation des données :** sauvegarde quotidienne selon la règle 3-2-1, remise en service en moins de 4 heures.
- **Disponibilité :** 99 % visée.

## Hors périmètre de la version 1

Paiement en ligne, application mobile native, visioconférence et plateforme de cours complète. Les assistants ACNO-Public et ACNO-Interne sont prévus pour la V2.

Écartés du site, car il ne fait que présenter et consulter :

- saisie et validation des notes (elles viennent d'un autre système, interrogé en lecture seule) ;
- préinscription et inscription en ligne ;
- formulaire de contact avec suivi des requêtes ;
- newsletter ;
- annuaire des alumni et témoignages ;
- page des entreprises partenaires et leur espace ;
- laboratoires de recherche ;
- bibliothèque de documents téléchargeables ;
- comptes pour les enseignants, les alumni et les entreprises.

## Organisation du dépôt

```text
├── .agents/     historique des décisions et des interventions des agents
├── diagrammes/  classes métier, cas d'utilisation et séquences
├── docs/        cahier des charges, base de données, maquettes et rapports
└── site/
    ├── frontend/ application React
    ├── backend/  API Spring Boot et migrations Flyway
    └── docker-compose.yml (PostgreSQL et Mailpit)
```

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
