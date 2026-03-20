# FIT24 – Full Folder Structure & What Each Part Does

---

## Project Root: `php-hostinger/`

```
php-hostinger/
├── api/                    # Backend API endpoints (JSON responses)
├── config/                 # Configuration files
├── css/                    # Stylesheets (includes admin-dashboard.css for admin UI)
├── img/                    # Images (logo, gym, trainers, icons)
├── includes/               # Reusable PHP modules
├── js/                     # Frontend JavaScript
├── sql/                    # Database schema & fix scripts
├── templates/              # HTML page templates
├── .htaccess               # Apache URL rewriting (Hostinger)
├── admin-login.php         # Admin login page
├── admin.php               # Admin dashboard
├── bmi-calculator.php      # BMI calculator page
├── index.php               # Homepage
├── membership-form.php     # Membership registration form
├── router.php              # Local dev URL router (not used on Hostinger)
├── start-server.bat        # One-click local server (Windows)
├── DEPLOYMENT.md           # Full deployment guide
├── DEPLOY_FIRST_TIME.md    # Quick first-time deploy checklist
├── FOLDER_STRUCTURE.md     # This file
└── README.md               # Quick start & testing
```

---

## Folders

### `api/` – Backend API Endpoints

| File | Purpose |
|------|---------|
| **analytics.php** | `GET /api/admin/analytics` – Returns total visits, unique visitors, recent page visits |
| **gallery-images.php** | `GET /api/gallery-images` – Returns list of gym/facility images for homepage gallery |
| **leads.php** | `GET /api/admin/leads` – Returns all WhatsApp lead enquiries |
| **register-user.php** | `POST /api/admin/register-user` – Saves new member from membership form |
| **save-lead.php** | `POST /api/leads` – Saves WhatsApp lead from homepage chat form |
| **users.php** | `GET /api/admin/users` – Returns all registered members |

---

### `config/` – Configuration

| File | Purpose |
|------|---------|
| **config.php** | App config: session, timezone (IST), base URL, paths |
| **database.php** | MySQL connection (DB_HOST, DB_NAME, DB_USER, DB_PASS) – **edit for Hostinger** |
| **database.example.php** | Template for database.php – copy & fill for deployment |

---

### `css/` – Stylesheets

| File | Purpose |
|------|---------|
| **style.css** | Main styles (homepage, navbar, sections, footer) |
| **responsive.css** | Mobile/tablet breakpoints |
| **index.css** | BMI calculator, admin login, form styles |
| **enhancements.css** | Extra polish (hero stats, cards, buttons, scroll hint) |

---

### `img/` – Images

| File | Purpose |
|------|---------|
| **logo.png** | FIT24 logo (navbar, footer) |
| **hero.png** | Hero section image |
| **about.png** | About section |
| **gym-img1..9.jpeg** | Gym/facility gallery images |
| **trainer1..6.jpg** | Trainer photos |
| **boxing.png, yoga.png, cycle.png, strength.png** | Class icons |

---

### `includes/` – Reusable PHP

| File | Purpose |
|------|---------|
| **visit_tracker.php** | Tracks page visits (homepage, join, BMI, admin) → saves to `page_visits` table |

---

### `js/` – Frontend JavaScript

| File | Purpose |
|------|---------|
| **main.js** | Navbar scroll, WhatsApp chat, lead form, gallery, plan cards, scroll reveal |

---

### `sql/` – Database Scripts

| File | Purpose |
|------|---------|
| **schema.sql** | Full schema (CREATE DATABASE + all tables + default admin) – for local MySQL |
| **schema-hostinger.sql** | All tables + default admin (no CREATE DATABASE) – for Hostinger phpMyAdmin import |

---

### `templates/` – HTML Pages

| File | Purpose |
|------|---------|
| **index.html** | Homepage (hero, about, classes, gallery, trainers, pricing, contact) |
| **bmi-calculator.html** | BMI calculator with unit toggle (cm/kg, ft/lbs) |
| **admin-login.html** | Admin login form |
| **admin-dashboard.html** | Admin panel (members, leads, activity, share form) |
| **admin-register.html** | Membership registration form (signature pad) |

---

## Root Files

### Entry Points (Pages)

| File | URL | Purpose |
|------|-----|---------|
| **index.php** | `/` | Homepage |
| **admin-login.php** | `/admin-login` | Admin login |
| **admin.php** | `/admin` | Admin dashboard (after login) |
| **bmi-calculator.php** | `/bmi-calculator` | BMI calculator |
| **membership-form.php** | `/join` | Membership registration form |

---

### Config & Routing

| File | Purpose |
|------|---------|
| **.htaccess** | Apache rewrite rules – maps clean URLs to PHP files (used on Hostinger) |
| **router.php** | PHP built-in server router – for local dev only (`php -S localhost:8080 router.php`) |
| **start-server.bat** | Starts local server on Windows (double-click to run) |

---

## Request Flow (Example)

```
User visits https://yoursite.com/join
    → .htaccess rewrites to membership-form.php
    → membership-form.php includes templates/admin-register.html
    → User submits form
    → JS POSTs to /api/admin/register-user
    → .htaccess rewrites to api/register-user.php
    → register-user.php saves to MySQL `users` table
    → Returns JSON success
```

---

## Database Tables

| Table | Purpose |
|-------|---------|
| **users** | Registered members (name, contact, address, signature, etc.) |
| **leads** | WhatsApp lead enquiries (name, email, phone) |
| **page_visits** | Website analytics (IP, user agent, page URL, visit time) |

---

## Local vs Hostinger

| Item | Local Dev | Hostinger |
|------|-----------|-----------|
| URL routing | `router.php` | `.htaccess` |
| Database | `config/database.php` (root/root) | `config/database.php` (Hostinger creds) |
| Schema | `sql/schema.sql` | `sql/schema-hostinger.sql` |
| Start command | `php -S localhost:8080 router.php` or `start-server.bat` | N/A (Apache serves) |
