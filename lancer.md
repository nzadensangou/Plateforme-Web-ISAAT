# Lancer le site

Les maquettes interactives sont dans le dossier `frontend/`. Aucune base de données ni aucun serveur n’est nécessaire : tout fonctionne avec des données fictives.

## Ce qu’il faut avoir

| Outil | Version | Vérifier avec |
|---|---|---|
| Node.js | 20.9 ou plus (24 LTS conseillée) | `node --version` |
| npm | fourni avec Node.js | `npm --version` |
| Un navigateur récent | Chrome, Firefox ou Edge | |

## Première fois : installer

```bash
cd frontend
npm install
```

L’installation télécharge les dépendances (une minute environ, connexion nécessaire). Elle ne se fait qu’une fois, puis à chaque changement de `package.json`.

## Lancer le site

```bash
cd frontend
npm run dev
```

Attendez la ligne `Ready`, puis ouvrez **http://localhost:3000/fr**.

**Si le port 3000 est déjà utilisé**, lancez-le sur un autre port :

```bash
npx next dev -p 3100
```

et ouvrez alors http://localhost:3100/fr.

Pour arrêter le site : `Ctrl + C` dans le terminal.

## Adresses à connaître

| Adresse | Contenu |
|---|---|
| `/fr` | Site public en français |
| `/en` | Site public en anglais |
| `/fr/connexion` | Connexion : boutons « Entrer comme » pour chaque profil |
| `/etudiant` | Espace étudiant |
| `/enseignant` | Espace enseignant |
| `/administration` | Espace administration |
| `/reseau` | Espace anciens diplômés et entreprises |
| `/etats-interface` | Chargement, liste vide, erreur, hors connexion |

Il n’y a pas de vraie connexion : pour entrer dans un espace, utilisez les boutons de démonstration de la page `/fr/connexion`.

## Voir le site sur téléphone

- **Dans le navigateur de l’ordinateur** (Chrome) : touche `F12`, puis l’icône d’appareil mobile en haut à gauche des outils, et choisissez une largeur de 360 px.
- **Sur un vrai téléphone** : branchez-le au même réseau Wi-Fi que l’ordinateur, trouvez l’adresse de l’ordinateur avec `hostname -I`, puis ouvrez `http://ADRESSE:3000/fr` dans le navigateur du téléphone.

## Version de production (plus proche de la réalité)

```bash
cd frontend
npm run build
npm start
```

Le site est alors servi sur http://localhost:3000. C’est cette version qui est utilisée pour mesurer la rapidité et l’accessibilité.

## Changer le nom de l’école

Ouvrez `frontend/src/lib/ecole.ts` : le nom, la ville, l’adresse, le téléphone et l’e-mail s’y trouvent. Tout le site est mis à jour. Les dates, montants et personnes sont fictifs (`frontend/src/lib/data/`).

## Les images des maquettes

Les écrans sont aussi enregistrés en images, sur téléphone et sur ordinateur, dans `docs/maquettes/captures/`. Ouvrez `docs/maquettes/index.html` dans un navigateur pour les parcourir.

## En cas de problème

| Symptôme | Solution |
|---|---|
| `command not found: npm` | Installer Node.js depuis https://nodejs.org |
| `Port 3000 is in use` | Lancer avec `npx next dev -p 3100` |
| Page blanche ou erreur après une mise à jour | Arrêter le site, supprimer le dossier `frontend/.next`, relancer `npm run dev` |
| Erreur à l’installation | Supprimer `frontend/node_modules`, puis refaire `npm install` |
| Le texte semble ne pas se mettre à jour | Recharger la page avec `Ctrl + Maj + R` |
