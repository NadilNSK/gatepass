# SFGPACS Backend — Laravel REST API

This directory hosts the **Layer 2 (Application Layer)** Laravel 13 REST API with Laravel Sanctum, MySQL 8.0, controlled private media storage (`private_local`), and LAN integration with the Python AI & Hardware Service (`ai-hardware-service/`).

## Quick Start (Docker Compose)

From the repository root (`D:\My Projects\gatepass`):

```powershell
# 1. Copy environment templates (never commit .env files)
Copy-Item .env.example .env
Copy-Item backend\.env.example backend\.env

# 2. Start MySQL 8, Backend API, and AI Hardware Service
docker compose up -d --build mysql backend ai-hardware-service

# 3. Generate APP_KEY, migrate, seed, and verify test suite
docker compose exec -T backend php artisan key:generate
docker compose exec -T backend php artisan migrate --seed
docker compose exec -T backend php artisan test
```

## Health Verification

- `GET /api/v1/health` checks live MySQL 8 connectivity and `ai-hardware-service` reachability.
