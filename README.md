# Living Yard, coming soon page

Landing page: opening slat reveal (from mockup 1) + Sketch to build (mockup 3). React + Vite.

- `npm install` then `npm run dev` to work locally.
- `npm run build` makes the static site in `dist/` (what Amplify deploys).
- `npm run build:preview` makes a single self-contained HTML file in `dist-preview/`.

## Deploy on AWS Amplify
1. Push this folder to a GitHub repo and connect it in Amplify Hosting (it picks up `amplify.yml`).
2. Environment variables:
   - `VITE_SIGNUP_ENDPOINT` = URL that accepts `POST {"email": "..."}` (Formspree, API Gateway + Lambda, etc). Empty = demo mode.

## Before launch
Edit `src/config.js`: launch date, WhatsApp number, email, Instagram link (all sample values now).
Replace the photos in `src/assets/` with full-resolution originals (current ones are cropped from an Instagram screenshot).
