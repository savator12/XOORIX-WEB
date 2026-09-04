# XOORIX - Future-Forward Digital Innovation

Responsive website project synchronized with **[xoorix.com](https://xoorix.com)**.

## Overview
This project displays cutting-edge digital solutions, services, team information, blog articles, and contact details fetched directly from **[xoorix.com](https://xoorix.com)**.

### Features
- **Dynamic Data Synchronization**: Fetches and parses content from `xoorix.com` using the automated Node.js fetcher (`scripts/fetch-xoorix.js`).
- **PHP Endpoint (`fetch_data.php`)**: Serves data to client-side scripts with CORS support.
- **Dynamic Frontend Integration (`js/xoorix-fetcher.js`)**: Automatically loads and renders live or cached services, counters, team members, and blog posts from `data/xoorix-data.json`.
- **Responsive High-Tech Design**: Modern UI with high-tech cyan accents, glassmorphism touches, and mobile responsiveness.
- **Careers & Contact Forms**: Application submission and contact inquiry forms.

---

## How to Fetch Data from xoorix.com

You can run the fetch script anytime to synchronize fresh content, blog articles, and team assets from `xoorix.com`:

```bash
# Using npm
npm run fetch-data

# Or directly with Node.js
node scripts/fetch-xoorix.js
```

This will:
1. Connect to `https://xoorix.com/`, `/about`, `/team`, `/blog`, and `/contact`.
2. Download brand assets and team images into `images/xoorix/`.
3. Save structured data into `data/xoorix-data.json`.

---

## Running the Website Locally

### Option 1: Static Web Server
```bash
npx serve -l 3000 .
# or
python -m http.server 3000
```
Then visit `http://localhost:3000`.

### Option 2: PHP Local Server (for Form Mailer support)
```bash
php -S localhost:8000
```
Then visit `http://localhost:8000`.
