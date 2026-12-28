# Arya Lakshmi — Cinematic React Portfolio

A fresh React + Vite portfolio inspired by the uploaded video: dark charcoal/black surfaces, red lighting, bold typography, a portrait-led hero, animated project cards and scroll-reveal sections.

## 1. Run locally

Install Node.js 20 or later. In VS Code, open this project folder and run:

```bash
npm install
npm run dev
```

Open the localhost URL printed by Vite (normally http://localhost:5173/).

## 2. Personalise before publishing

- Replace `public/assets/arya-profile.jpg` with your preferred portrait (keep the same filename).
- Replace `public/assets/Arya_Lakshmi_CV.pdf` with your latest CV (keep the same filename).
- In `src/App.jsx`, update the email `aryalakshmi@example.com` to your real professional email.
- Replace the generic LinkedIn URL with your actual profile URL.
- Add actual GitHub repository links to project cards when you have verified repository URLs. Project cards currently show project summaries and technology tags; they do not invent links.
- Review every skill label and remove anything you have not used. Items explicitly marked “learning” are learning areas.

## 3. Main files

- `src/App.jsx` — all React sections and content data.
- `src/styles.css` — complete layout, colour palette, responsive styles and animations.
- `public/assets/` — portrait and CV.
- `vite.config.js` — local/GitHub Pages base path.
- `.github/workflows/deploy.yml` — automatic GitHub Pages deployment.

## 4. GitHub Pages

The included workflow currently assumes your repository is named `portfolio` and deploys from the `main` branch.

If your repository has a different name, change `/portfolio/` in `vite.config.js` to `/<your-repository-name>/`.

Push the project to the `main` branch, then in GitHub open:
Settings → Pages → Build and deployment → Source → GitHub Actions.

If you use a custom domain or a user site repository named `username.github.io`, set the Vite `base` to `/` instead.

## Notes

- Scroll reveals and count-up metrics use the browser's Intersection Observer API.
- The portrait has CSS-based ambient glow, orbit rings, light sweep and floating tags.
- The site uses Lucide icons and Google Fonts; those external assets need an internet connection.
- The statistics are based on the seven project entries and two stated career focus areas, not years of professional experience.
