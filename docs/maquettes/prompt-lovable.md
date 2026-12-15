# Prompts Lovable — maquettes de la plateforme

Avant de coller : joignez le logo de l'école (`frontend/public/logo-issat.png`) et, si vous en avez, de vraies photos.
Envoyez les prompts **un par un**, dans l'ordre, après avoir vérifié le résultat précédent.

## Prompt 1 — Fondations et vitrine publique

```text
Tu es designer d'interfaces et développeur front-end. Crée les maquettes interactives de la plateforme web de ISSAT, une école supérieure d'ingénieurs au Cameroun.

PÉRIMÈTRE TECHNIQUE
- Maquettes front-end uniquement, avec des données fictives dans des fichiers séparés.
- Aucune base de données, aucune authentification réelle, aucun backend.
- React, TypeScript, Tailwind CSS, composants shadcn/ui réutilisables.
- Interface en français, avec un sélecteur FR / EN fonctionnel dont les textes sont dans des fichiers de traduction.

POUR QUI
- Futurs bacheliers et parents : ils veulent savoir vite quand est le concours, s'ils sont éligibles, combien ça coûte, quelles filières existent. Ils sont sur un téléphone Android d'entrée de gamme avec une connexion lente, et méfiants face aux informations périmées.
- Étudiants, enseignants, administration, anciens diplômés et entreprises : traités dans les étapes suivantes.

PROBLÈME À RÉSOUDRE
Aujourd'hui les informations sont dispersées, tardives, enfermées dans des PDF lourds et rangées selon la logique de l'administration. Organise tout selon les questions des visiteurs.

DIRECTION ARTISTIQUE
Le site doit ressembler à celui d'une vraie institution, conçu à la main par une équipe qui connaît ses étudiants : sobre, éditorial, chaleureux, crédible.
- Fond blanc cassé #FAF7F2, surfaces blanches, texte #1C1B19.
- Couleur principale : le bleu du logo de l'école, #003088 ; accent : l'orange du logo (#F09000 pour les décors, assombri en #A85200 quand il sert à écrire du texte), utilisé avec parcimonie.
- Titres en Source Serif 4, texte en Source Sans 3, corps de 16 px minimum, lignes de 75 caractères maximum.
- Mise en page alignée à gauche, hiérarchie portée par la typographie et l'espacement, bordures fines, coins peu arrondis (4 à 8 px), ombres rares.
- Listes et tableaux quand le contenu est une liste ou un tableau.
- Emplacements photo clairement légendés (« Photo : atelier de génie informatique ») en attendant les vraies photos.

À NE PAS FAIRE
Dégradés violets ou bleus, effets de verre, halos et formes floues, emojis en guise d'icônes, icônes « étincelles », grande bannière centrée avec slogan creux, rangées répétitives de trois cartes identiques, statistiques et témoignages inventés, photos de banque d'images, lorem ipsum, animations décoratives, carrousels, fenêtres surgissantes.

TON DES TEXTES
Français simple et direct, comme un agent de scolarité serviable. « Dates du concours » plutôt que « Découvrez votre avenir ». Verbes d'action précis sur les boutons : « Voir les frais », « Envoyer le message ».

AFFORDANCE ET INTUITION
- Un bouton ressemble à un bouton, un lien est souligné, un champ a une bordure et un libellé toujours visible.
- Un seul bouton principal par écran.
- Aucune action cachée derrière le survol ; icônes toujours accompagnées d'un texte.
- États distincts : normal, survol, focus, actif, désactivé (avec l'explication), en cours.
- La page actuelle est signalée dans le menu ; fil d'Ariane sur les pages profondes.
- Depuis l'accueil, filières, dates du concours et frais sont atteints en 3 clics au maximum.

PRINCIPES D'IHM À APPLIQUER
Critères de Bastien et Scapin et heuristiques de Nielsen : guidage, faible charge de travail, contrôle par l'utilisateur, prévention des erreurs et messages clairs, cohérence, reconnaissance plutôt que mémorisation, langage de l'utilisateur.

ACCESSIBILITÉ (WCAG 2.2 AA)
Contraste d'au moins 4,5:1, navigation complète au clavier, focus très visible, zones tactiles de 44 px, HTML sémantique, lien « Aller au contenu », jamais d'information donnée par la couleur seule, respect de la réduction des animations.

MOBILE D'ABORD ET LÉGÈRETÉ
Conçois d'abord à 360 px de large, puis tablette et ordinateur. Pages légères, peu de dépendances, images différées.

ÉCRANS À CRÉER MAINTENANT
1. Accueil : prochaine échéance du concours avec la date de mise à jour ; accès directs « Filières », « Concours », « Frais » ; dernières actualités ; recherche.
2. Présentation : histoire, mot du directeur, départements, vision.
3. Filières (liste) et fiche filière : objectifs, matières, débouchés, frais, conditions d'accès.
4. Concours : éligibilité, calendrier, centres d'examen, pièces du dossier sous forme de liste à cocher, brochures PDF avec leur poids.
5. Frais : grille lisible sur mobile, en FCFA, sans paiement en ligne.
6. FAQ avec recherche.
7. Contact : formulaire avec validation expliquée, confirmation d'envoi, adresse, téléphone, plan.
8. Actualités et résultats de recherche, y compris « aucun résultat » avec des suggestions.
9. Connexion : identifiant, mot de passe affichable, collage autorisé, erreur claire, lien « mot de passe oublié ».

Utilise des données d'exemple réalistes pour le Cameroun (noms, villes, FCFA) et affiche la mention « Données d'exemple » dans le pied de page.
Commence par la charte et les composants de base, puis construis les écrans.
```

## Prompt 2 — Espace étudiant

```text
En gardant exactement la même charte et les mêmes composants, crée l'espace étudiant. Il s'agit d'un outil de travail quotidien : dense mais calme, lisible en quelques secondes sur téléphone.

Sur la page de connexion, ajoute des boutons « Entrer comme : étudiant, enseignant, administration, alumni, entreprise », clairement marqués « Démonstration ».

Navigation : barre en bas sur mobile (5 entrées maximum, avec texte), menu latéral sur ordinateur.

Écrans :
1. Tableau de bord : prochain cours avec sa salle, changements de salle et absences d'enseignants, dernières notes, communiqués non lus. Profil, filière et niveau visibles.
2. Emploi du temps : vue jour sur mobile, semaine sur ordinateur ; examens et rattrapages ; changements signalés par un texte et une icône.
3. Notes : par semestre et par matière, avec le statut « En attente de validation » ou « Validée ».
4. Communiqués : liste filtrable, lu / non lu.
5. Requêtes : déposer une requête, pièce jointe, puis suivre ses étapes « Envoyée, En cours, Traitée ou Rejetée » avec le motif.
6. Ressources : liens vers Moodle, signalés comme externes.
7. Recherche interne.

Montre aussi les états chargement, liste vide, erreur avec « Réessayer » et hors connexion. Un brouillon de requête n'est pas perdu en cas de coupure.
```

## Prompt 3 — Enseignants et administration

```text
Avec la même charte, crée les espaces enseignant et administration.

ENSEIGNANT
- Tableau de bord : ses matières et les notes restant à saisir.
- Saisie des notes : tableau par classe, saisie au clavier (Entrée passe à l'étudiant suivant), note sur 20 contrôlée immédiatement, brouillon enregistré avec l'heure, récapitulatif avant soumission.

ADMINISTRATION
- Tableau de bord : éléments en attente (notes à valider, messages, requêtes).
- Validation des notes : récapitulatif, anomalies mises en évidence, confirmation avant validation en indiquant que la note sera verrouillée.
- Historique d'une note : qui, quand, ancienne et nouvelle valeur. Correction d'une note validée uniquement par une demande motivée.
- Actualités et avis : créer, prévisualiser, publier, archiver.
- Informations de concours, emplois du temps (détection des conflits de salle), messages du formulaire de contact, requêtes, utilisateurs et rôles.

Les actions irréversibles demandent une confirmation qui nomme précisément l'objet concerné. Les actions réversibles proposent « Annuler ». Les tableaux restent utilisables sur mobile.
```

## Prompt 4 — Alumni et entreprises

```text
Avec la même charte, crée l'espace réseau :
1. Annuaire des anciens : recherche par promotion, filière et ville ; chaque personne choisit les informations visibles.
2. Offres de stage, d'emploi et de projets de fin d'études : consultation, filtres, fiche, dépôt en étapes avec brouillon et aperçu, statut « En attente de validation ».
3. Événements alumni.
4. Demande de partenariat : formulaire court, confirmation, suivi.
```

## Prompt 5 — Vérification

```text
Audite tous les écrans avec les heuristiques de Nielsen, les critères de Bastien et Scapin et WCAG 2.2 AA. Vérifie à 360 px, au clavier seul et en anglais. Liste les problèmes par gravité, puis corrige-les. Signale aussi tout élément qui paraît générique ou produit automatiquement et remplace-le par un contenu propre à l'école.
```
