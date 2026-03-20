# FIT24 Fitness Club - PHP Project

Professional PHP project for FIT24 Fitness Club (JP Nagar). Runs on Hostinger shared hosting or locally.

---

## Quick Start (Local Development)

### 1. Prerequisites
- [x] PHP 8.x installed (`php -v`)
- [x] MySQL running
- [x] Database `fit24jpnagar` created
- [x] Schema imported (`sql/schema.sql` locally, or `sql/schema-hostinger.sql` on Hostinger) — includes **`admins`** and default admin

### 2. Configure Database
Edit `config/database.php`:
```php
define('DB_HOST', 'localhost');
define('DB_NAME', 'fit24jpnagar');
define('DB_USER', 'root');
define('DB_PASS', 'your_password');
```

### 3. Start Server

**Option A – Double-click (Windows)**  
Double-click `start-server.bat`

**Option B – Terminal**
```bash
cd php-hostinger
php -S localhost:8080 router.php
```

### 4. Open in Browser
**http://localhost:8080/**

---

## Testing Checklist

Use this to verify the whole project works:

### Pages
| Page | URL | Check |
|------|-----|-------|
| Homepage | http://localhost:8080/ | Loads, images visible |
| BMI Calculator | http://localhost:8080/bmi-calculator | Form works, plan shows |
| Membership Form | http://localhost:8080/join | Form loads, signature pad works |
| Admin Login | http://localhost:8080/admin-login.php | Login form loads |

### Admin (after login)
| Feature | Check |
|---------|-------|
| Dashboard | Stats, members, leads visible |
| Members | List loads, preview works |
| Leads | WhatsApp leads list |
| Activity | Page visits shown |
| Share Form | Copy link, QR code, WhatsApp share |
| Member PDF | Download PDF works |

### Admin login (server-side)
- Credentials are stored in the **`admins`** table as a **bcrypt hash** (not in HTML/JS).
- **Default (after fresh schema import):** username `fit24admin` / password `TrainHard@Fit24` — **change this after first login** and **do not share** (treat like any admin secret).
- **Already have a live site?** In phpMyAdmin run:  
  `UPDATE admins SET password_hash = '$2y$10$ehBOcSqyrOVDoLle25k1lO0HY3W.YFRU5QUovvOCG292WcAO9YiNy' WHERE username = 'fit24admin';`  
  Then log in with the password above, or generate your own hash with `scripts/hash-password.php` and update that column.
- **Change password:** run `php scripts/hash-password.php "YourNewPassword"`, then in phpMyAdmin update `admins.password_hash` for your user.
- **Logout** clears the PHP session; protected APIs return **401** without a valid session.

### Forms
| Form | Action |
|------|--------|
| Membership | Submit → appears in Admin → Members |
| WhatsApp lead | Submit on homepage → appears in Admin → Leads |
| BMI | Enter height/weight → plan recommendation |

---

## Project Structure

```
php-hostinger/
├── config/          # Database, app config
├── includes/        # Visit tracker
├── api/             # REST endpoints (JSON)
├── templates/       # HTML pages
├── css/             # Styles
├── js/              # Frontend logic
├── img/             # Images
├── sql/             # Database schema
├── index.php        # Homepage
├── admin-login.php  # Admin login
├── admin.php       # Admin dashboard
├── bmi-calculator.php
├── membership-form.php
├── router.php       # Local dev URL routing
└── start-server.bat # One-click start (Windows)
```

---

## Deployment to Hostinger

See **DEPLOYMENT.md** for full steps.

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| 404 on /bmi-calculator | Use `php -S localhost:8080 router.php` |
| Images not loading | Ensure `img/` folder exists with all images |
| Database error | Check `config/database.php` credentials |
| Gallery empty | Fallback images used if API fails – should still show |
