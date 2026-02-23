
This README explains how to set up and run the backend on another machine, create the database, and perform common tasks.

**Quick steps (summary)**
- Install PHP, Composer, Node.js, MySQL
- Copy `.env.example` → `.env`, edit DB + mail
- Run `composer install`, `npm install`
- Create database, run `php artisan migrate --seed`
- Serve with XAMPP/Apache or `php artisan serve`

## Requirements
- PHP 8.0 or newer
- Composer
- Node.js + npm
- MySQL / MariaDB
- XAMPP (recommended on Windows) or another web server

## Full setup (Windows / other)
1. Open terminal and go to backend folder:

```powershell
cd C:\xampp\htdocs\alpha_intern\backend
```

2. Install PHP dependencies:

```powershell
composer install
```

3. Install JS dependencies (for Vite frontend assets):

```powershell
npm install
```

4. Copy and edit environment file:

```powershell
copy .env.example .env
# then open .env and set DB_ and MAIL_ values
```

Minimum database settings in `.env`:

```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=alpha_intern
DB_USERNAME=root
DB_PASSWORD=
```

5. Generate app key:

```powershell
php artisan key:generate
```

6. Create the database (use phpMyAdmin or MySQL CLI):

```sql
CREATE DATABASE react_store CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

7. Run migrations and seeders:

```powershell
php artisan migrate --seed
```

8. Create storage link (used for user-uploaded files):

```powershell
php artisan storage:link
```

9. Build or run assets:
- Development (hot reload): `npm run dev`
- Production build: `npm run build`

## Serve the application
- With XAMPP/Apache: point a virtual host to `backend/public` (recommended for Windows).
- Quick dev server: `php artisan serve --host=127.0.0.1 --port=8000`

## Create DB on a fresh machine (step-by-step)
1. Install XAMPP and start Apache & MySQL.
2. Open `http://localhost/phpmyadmin`, create database `alpha_intern`.
3. Ensure `.env` has the same DB name and credentials.
4. Run `php artisan migrate --seed`.

## Project overview (brief)
- `app/Models` — Eloquent models (User, Product, Order, Cart, Category, EmailOtp)
- `app/Http/Controllers` — API / web controllers
- `routes/api.php` — API routes used by the frontend
- `resources/views` — Blade views (if any)
- `public/` — web entry (assets)
- `database/migrations` and `database/seeders` — DB setup
- `tests/` — PHPUnit tests

## Mail / OTP
- The project sends OTP emails. Configure `MAIL_` values in `.env`. For local development, Mailtrap is recommended.

## Common commands
- `composer install` — install PHP packages
- `npm install` — install JS packages
- `php artisan migrate` — run migrations
- `php artisan db:seed` — run seeders
- `php artisan queue:work` — run queue worker
- `php artisan tinker` — interactive REPL
- `php artisan route:list` — list routes

## Tests
- Run tests:

```powershell
php artisan test
# or
./vendor/bin/phpunit
```

## Troubleshooting
- If `php` is not found on Windows, use `C:\xampp\php\php.exe artisan ...` or add `C:\xampp\php` to PATH.
- Migrations fail: check DB credentials and that the database exists.
- Permission issues on `storage` / `bootstrap/cache`: ensure write permissions for the webserver user.
- Assets 404: run `npm run dev` (Vite) or `npm run build`.

## Next steps I can do for you
- Add a sample `.env.example` with required keys (I can create it).
- Create a small script to bootstrap a dev machine.
- Add an Apache virtual host example for Windows.

If you want one of these, tell me which and I'll add it.
