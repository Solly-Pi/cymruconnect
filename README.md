# Cymru Connect

Marketing website for Cymru Connect — a Welsh technology company offering web design, CCTV installation, social media management, and (coming soon) WISP rural internet services.

Built with **Astro** + **Tailwind CSS**, ready to deploy on **Netlify**.

## Project structure

```
/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.astro          # Sticky nav with mobile hamburger menu
│   │   ├── Hero.astro            # Hero with animated network-map visual
│   │   ├── About.astro           # About Cymru Connect
│   │   ├── Services.astro        # 4 service cards
│   │   ├── Packages.astro        # Silver / Gold / Platinum+ pricing
│   │   ├── WhyChooseUs.astro     # 6 trust-building feature points
│   │   ├── ComingSoonWisp.astro  # WISP coming-soon section
│   │   ├── Contact.astro         # Quote form + success message
│   │   └── Footer.astro
│   ├── layouts/
│   │   └── Layout.astro          # <head>, global CSS, scroll-reveal script
│   ├── pages/
│   │   └── index.astro           # Assembles all sections
│   └── styles/
│       └── global.css            # Tailwind layers, fonts, reusable classes
├── astro.config.mjs
├── tailwind.config.mjs
├── netlify.toml
└── package.json
```

## Local development

```bash
npm install
npm run dev
```

Visit `http://localhost:4321`.

## Build for production

```bash
npm run build
```

Outputs a fully static site to `dist/`.

## Deploying to Netlify

**Option A — Drag and drop:**
1. Run `npm install && npm run build` locally.
2. Drag the generated `dist/` folder onto [app.netlify.com/drop](https://app.netlify.com/drop).

**Option B — Git-connected (recommended):**
1. Push this project to a GitHub/GitLab/Bitbucket repo.
2. In Netlify, "Add new site" → "Import an existing project" → connect the repo.
3. Build command: `npm run build`. Publish directory: `dist`. (Already set in `netlify.toml`.)

## Notes

- The contact form does not currently send anywhere — it shows a success message on submit. To make it functional, point the `<form>` at a service like Netlify Forms, Formspree, or a serverless function, and remove or adapt the JS `preventDefault` handler in `Contact.astro`.
- Placeholder contact details (`hello@cymruconnect.co.uk`, `00000 000000`) live in `Footer.astro` and `Contact.astro` — update with real details before launch.
- Colour tokens, fonts, and animation timings are centralised in `tailwind.config.mjs` and `src/styles/global.css` for easy rebranding.
