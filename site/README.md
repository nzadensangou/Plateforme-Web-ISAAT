# Site ISAAT — version d'essai

Toutes les commandes se lancent depuis ce dossier (`site/`).

Prérequis : Docker Compose, Java 21, Maven, Node.js et npm.

Tous les ports viennent de `.env.local`, que chaque développeur crée à partir du
modèle versionné `.env.example` (qui contient les ports par défaut). Le fichier
`.env.local` n'est pas versionné.

1. Préparer la configuration locale :

   ```sh
   cp .env.example .env.local   # puis adapter les ports si besoin
   npm --prefix frontend ci
   ```

2. Lancer chaque partie dans son terminal avec le script `dev.sh` :

   ```sh
   ./dev.sh db      # PostgreSQL + Mailpit (Docker)
   ./dev.sh api     # API Spring Boot
   ./dev.sh front   # site React (Vite)
   ./dev.sh stop    # arrête les conteneurs
   ```

Par défaut, le site est servi sur `http://localhost:5173`, l'API sur
`http://localhost:8080` et la boîte de réception de démonstration sur
`http://localhost:8025`. Au premier démarrage, Flyway prépare le schéma et
l'application ajoute des données de démonstration.

Comptes locaux de démonstration :

| Rôle | Adresse | Mot de passe |
|---|---|---|
| Administration | `admin@isaat.test` | `admin123` |
| Étudiant | `etudiant@isaat.test` | `etudiant123` |

Ces comptes et mots de passe sont réservés au développement local. Ne pas les
réutiliser en production. Avant tout déploiement, configurer au minimum un secret
JWT dédié, HTTPS et un véritable serveur de courriel, désactiver les données de
démonstration (`SEED_DEMO=false`) et remplacer les contenus provisoires.

## Dépannage

- **Port déjà utilisé :** changer la valeur dans `.env.local`, puis relancer
  (`./dev.sh stop` et `./dev.sh db` pour PostgreSQL et Mailpit).
- **`SITE_PORT manquant` au lancement de Vite :** `.env.local` n'existe pas encore.
- **Notes :** par défaut, un simulateur intégré à l'API répond (matricule `24A001` : notes ;
  `24A002` : aucune note ; autre : inconnu). Pour un vrai système, définir `NOTES_URL` et
  `NOTES_SIMULATEUR=false`.
- **Repartir d'une base vide :** `./dev.sh stop`, supprimer le volume Docker
  `site_isaat_pg_data`, puis `./dev.sh db`.
