# arabic-calligraphy-generator

Modern full-stack Arabic Calligraphy Generator built with React + Vite + Tailwind CSS frontend and Flask backend.

## Overview

This project lets users type English or Arabic text, transliterates English into Arabic-style script, applies beautiful calligraphy-inspired design presets, and exports a high-quality PNG preview.

## Features

- English-to-Arabic transliteration API with rule-based mappings
- Arabic input passthrough (input remains unchanged if already Arabic)
- 10 style presets: Naskh, Thuluth, Diwani, Kufic, Ruq'ah, Modern, Luxury Gold, Tattoo Style, Neon Style, Minimal Black
- Full customization controls:
  - Font size
  - Text color
  - Background color
  - Transparent background toggle
  - Gold effect toggle
  - Shadow toggle
  - Border toggle
  - Alignment selector (left, centre, right)
  - Canvas size selector (Square, Story, Banner)
- Live preview canvas with RTL Arabic rendering
- Download preview as PNG via html2canvas
- Copy Arabic text and shareable link
- Mobile responsive luxury black/gold UI
- SEO content sections and FAQ
- AdSense-ready metadata and privacy policy page

## Tech Stack

### Frontend

- React
- Vite
- Tailwind CSS
- Framer Motion
- html2canvas
- lucide-react
- react-router-dom

### Backend

- Python
- Flask
- Flask-CORS
- Pillow
- arabic-reshaper
- python-bidi

## Folder Structure

```
arabic-calligraphy-generator/
|-- backend/
|   |-- app.py
|   |-- requirements.txt
|   `-- services/
|       |-- transliteration.py
|       |-- renderer.py
|       `-- styles.py
|-- frontend/
|   |-- package.json
|   |-- vite.config.js
|   |-- index.html
|   |-- tailwind.config.js
|   |-- postcss.config.js
|   `-- src/
|       |-- App.jsx
|       |-- main.jsx
|       |-- index.css
|       |-- components/
|       |   |-- Header.jsx
|       |   |-- Hero.jsx
|       |   |-- TextInputBox.jsx
|       |   |-- TransliterationOutput.jsx
|       |   |-- StyleSelector.jsx
|       |   |-- CustomisationPanel.jsx
|       |   |-- PreviewCanvas.jsx
|       |   |-- DownloadButtons.jsx
|       |   |-- SEOContent.jsx
|       |   |-- FAQ.jsx
|       |   `-- Footer.jsx
|       |-- pages/
|       |   |-- Home.jsx
|       |   |-- ArabicNameGenerator.jsx
|       |   |-- ArabicTattooGenerator.jsx
|       |   |-- ArabicCalligraphyFonts.jsx
|       |   |-- About.jsx
|       |   |-- PrivacyPolicy.jsx
|       |   |-- Terms.jsx
|       |   `-- Contact.jsx
|       `-- utils/
|           `-- api.js
`-- README.md
```

## Backend Setup

```powershell
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

Backend runs on `http://localhost:5000`.

## Frontend Setup

```powershell
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` and uses API base URL `http://localhost:5000`.

## API Endpoints

### Health Check

- Method: `GET`
- URL: `/health`
- Response:

```json
{
  "status": "ok",
  "message": "Arabic Calligraphy API running"
}
```

### Transliteration

- Method: `POST`
- URL: `/api/transliterate`
- Request:

```json
{
  "text": "Pradip"
}
```

- Response:

```json
{
  "input": "Pradip",
  "arabic": "براديب"
}
```

## Deployment Guide

### Backend

Production-ready backend files are included:

- `backend/Procfile` (gunicorn start command)
- `backend/runtime.txt` (Python runtime version)
- `backend/requirements.txt` (includes `gunicorn`)

Recommended: Render Web Service

1. Push the repository to GitHub.
2. In Render, create a new **Web Service** from your repo.
3. Configure:
  - Root Directory: `backend`
  - Build Command: `pip install -r requirements.txt`
  - Start Command: `gunicorn -b 0.0.0.0:$PORT app:app`
4. Set environment variables:
  - `PORT` = `10000` (Render default; optional)
  - `FLASK_DEBUG` = `0`
  - `CORS_ORIGINS` = your frontend domains separated by commas
    - Example: `https://your-site.vercel.app,https://your-site.netlify.app`
5. Deploy and verify:
  - `GET https://your-backend.onrender.com/health`

### Frontend

Production-ready frontend files are included:

- `frontend/.env.example`
- `frontend/vercel.json` (SPA rewrite)
- `frontend/netlify.toml` (SPA redirect)

The frontend now reads backend URL from env:

- `VITE_API_BASE_URL`

Vercel deployment:

1. Import repository in Vercel.
2. Set Root Directory to `frontend`.
3. Add environment variable:
  - `VITE_API_BASE_URL` = your deployed backend URL
    - Example: `https://your-backend.onrender.com`
4. Deploy.

Netlify deployment:

1. Create new site from Git.
2. Set Base directory to `frontend`.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Add environment variable:
  - `VITE_API_BASE_URL` = your deployed backend URL
6. Deploy.

Post-deploy checklist:

1. Open frontend and generate text to confirm API works.
2. Check browser network tab for `/api/transliterate` success.
3. Confirm backend `CORS_ORIGINS` includes your frontend domain.

## Future Improvements

- Add advanced transliteration dictionary and pronunciation hints
- Add user-uploadable font support
- Add SVG export and transparent PNG optimization
- Add saved history and favorite presets
- Add backend image rendering endpoint for server-side export

## SEO Checklist

This project now includes technical SEO basics:

- Route-based dynamic title and description metadata
- Canonical URL updates per route
- Open Graph and Twitter metadata updates
- `robots.txt` for crawler instructions
- `sitemap.xml` with all main routes

Before going live, update these placeholders:

1. In `frontend/.env.example` (and your real env), set `VITE_SITE_URL` to your real domain.
2. In `frontend/public/robots.txt`, replace `https://your-domain.com`.
3. In `frontend/public/sitemap.xml`, replace all `https://your-domain.com` entries.

After deployment, submit your sitemap in Google Search Console:

1. Open Search Console for your domain.
2. Go to Sitemaps.
3. Submit `https://your-domain.com/sitemap.xml`.
4. Request indexing for key pages (`/`, `/arabic-name-generator`, `/arabic-tattoo-generator`).
