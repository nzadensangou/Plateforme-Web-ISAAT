#!/usr/bin/env bash
# Lance les parties du site de développement en lisant les ports dans .env.local.
#   ./dev.sh db      PostgreSQL + Mailpit (Docker)
#   ./dev.sh api     API Spring Boot
#   ./dev.sh front   site React (Vite)
#   ./dev.sh stop    arrête les conteneurs
set -euo pipefail
cd "$(dirname "$0")"
[ -f .env.local ] || { echo "Créez d'abord .env.local : cp .env.example .env.local" >&2; exit 1; }
set -a; . ./.env.local; set +a
case "${1:-}" in
  db)    docker compose --env-file .env.local up -d ;;
  api)   cd backend && mvn -q spring-boot:run ;;
  front) cd frontend && npm run dev ;;
  stop)  docker compose --env-file .env.local down ;;
  *)     sed -n '2,6p' "$0"; exit 1 ;;
esac
