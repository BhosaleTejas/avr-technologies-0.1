# AVR Technologies — Frontend

React + Vite + Tailwind CSS + Framer Motion + React Router.

## Run locally
    npm install
    npm run dev        # http://localhost:5173

## Build
    npm run build      # output in /dist

## Deploy to Netlify
Push to GitHub, then on Netlify: Add new site → Import from Git.
Build command `npm run build`, publish directory `dist` (already set in netlify.toml).
SPA routing is handled by netlify.toml and public/_redirects.

## Content to replace
- src/data.js: email, location, social links, projects
- Founder name/bio: src/pages/Home.jsx and src/pages/About.jsx
- Founder photo: public/images/founder.jpg
- Logo: public/logo.svg and public/favicon.svg (redrawn from your logo; replace with your transparent PNG/SVG when ready)
- Founder name: edit the text in src/pages/Home.jsx and About.jsx (photo is already in public/images/founder.jpg)
- Contact form backend hook: src/pages/Contact.jsx (see TODO)

## Backend & Database (Supabase + Email to avr.technologies.connect@gmail.com)
1. Open your Supabase project (`https://pvkbnoyevvxxzlwxxlrr.supabase.co`), go to **SQL Editor**, and run [`supabase/schema.sql`](./supabase/schema.sql).
2. Copy `.env.example` to `.env` for local development and fill in your Supabase keys and Gmail App Password.
3. Choose your backend host (both share `shared/submissionHandler.js`):
   - **Option 1 — Netlify Functions (recommended if hosting everything on Netlify):** Set environment variables in Netlify **Site configuration → Environment variables**.
   - **Option 2 — Render Web Service:** Connect this repo on Render using [`render.yaml`](./render.yaml), set your secret env vars (`SUPABASE_SERVICE_ROLE_KEY`, `SMTP_PASS`, `CORS_ORIGIN`), and set `VITE_API_URL` in Netlify to your Render service URL.

## Free forms fallback (Netlify Forms)
The hidden forms in `index.html` remain enabled as a fallback. In Netlify → **Forms → Form notifications**, add an email notification to `avr.technologies.connect@gmail.com`.

## After you get your domain
Replace YOUR-SITE.netlify.app in public/sitemap.xml and public/robots.txt.
Add your Cal.com or Calendly link to `calendar` in src/data.js to show "Book a call".
