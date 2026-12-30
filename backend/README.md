# SFGPACS Backend — Laravel REST API

This directory hosts the **Layer 2 (Application Layer)** Laravel 11+ REST API with Laravel Sanctum, Laravel Reverb, and MySQL 8 integration.

## Current Status
Pending Docker Desktop startup (or local PHP 8.3+ and Composer installation) to initialize the Laravel framework cleanly.

## Initialization Steps (Once Docker Desktop is Running)

From the project root (`D:\My Projects\gatepass`):

```powershell
# 1. Copy root .env template and set local dev passwords
Copy-Item .env.example .env

# 2. Build and start MySQL 8 + PHP 8.3 backend container
docker compose up -d --build mysql backend

# 3. Scaffold Laravel inside the backend container (temporary dir to preserve .env.example)
docker compose exec backend sh -c "composer create-project laravel/laravel /tmp/laravel && cp -rn /tmp/laravel/. /var/www/html/ && rm -rf /tmp/laravel"

# 4. Install Sanctum, Reverb, Excel, and DomPDF
docker compose exec backend sh -c "php artisan install:api && php artisan install:broadcasting --reverb"

# 5. Copy backend/.env.example -> backend/.env, generate APP_KEY, and run migrations & tests
docker compose exec backend sh -c "cp .env.example .env && php artisan key:generate && php artisan migrate && php artisan test"
```
