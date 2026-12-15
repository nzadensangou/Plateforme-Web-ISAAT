# Plateforme ISAAT

Socle initial de la plateforme bilingue de l'ISAAT.

## Stack

- `frontend/` : Next.js, React, TypeScript et Tailwind CSS. La page d'accueil est une première maquette fonctionnelle ; les routes filières, admission et connexion sont des écrans de structure.
- `backend/` : Spring Boot, Spring Security, API REST et Flyway.
- PostgreSQL 16 pour les données.
- Docker Compose pour l'environnement de développement et la démonstration.

## Pré-requis

- Node.js 22 et npm
- Java 21 et Maven 3.8+
- Docker avec Docker Compose v2 (facultatif si les services sont lancés séparément)

## Lancement local avec Docker Compose

1. Copier `.env.example` vers `.env`.
2. Remplacer les mots de passe d'exemple et générer un secret JWT Base64 d'au moins 32 octets, par exemple avec `openssl rand -base64 48`.
3. Pour créer le premier administrateur système, définir `SECURITY_BOOTSTRAP_ADMIN_USERNAME` et `SECURITY_BOOTSTRAP_ADMIN_PASSWORD` dans `.env`. Le compte est créé uniquement si la base ne contient encore aucun compte et doit changer son mot de passe à la première connexion.
4. Lancer `docker compose up --build`.

L'interface répond sur `http://localhost:3000` et l'API sur `http://localhost:8080`. PostgreSQL n'est pas publié sur l'hôte. Ne réutilisez pas les valeurs d'exemple en dehors d'un environnement local jetable.

## Lancement sans Docker

- Frontend : `cd frontend && npm install && npm run dev`
- Backend : fournir `DATABASE_URL`, `DATABASE_USER`, `DATABASE_PASSWORD` et `JWT_SECRET`, puis exécuter `mvn -f backend/pom.xml spring-boot:run` depuis la racine.

Le backend refuse les routes inconnues par défaut. Les routes publiques doivent être explicitement déclarées sous `/api/v1/public/**`; les routes métier doivent être associées au rôle requis dans la configuration de sécurité avant d'être ajoutées. L'authentification fournit un access token de 15 minutes et un refresh token à usage unique de 7 jours ; les mots de passe sont hachés avec BCrypt, et cinq échecs de connexion entraînent un blocage de 15 minutes.
