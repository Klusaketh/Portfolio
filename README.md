# Saketh's Portfolio

One-page portfolio for **Paramkusam Saketha Sreevatsa (Saketh)**, aspiring AI/ML engineer.
Concept: *"Trained on real projects"*. It has a particle-network hero, a scroll "training progress" bar,
log-style section labels, Problem → Approach → Result project cards, a "Training log" timeline
and a terminal-style contact section.

Built with **React + Vite + Tailwind CSS + Framer Motion**. Dark theme by default, with a light-mode toggle.

Live: https://klusaketh.github.io/Portfolio/

## Run it locally

You need Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:5173. The page reloads as you edit.

To test the production build:

```bash
npm run build      # outputs to dist/
npm run preview    # serves dist/ at http://localhost:4173
```

## Edit the content: only `src/data/portfolio.js`

Every piece of text, every link and every list on the site comes from **`src/data/portfolio.js`**.
Components only read from it, so you never need to touch them to update the site.

| To change...                     | Edit this export in `portfolio.js`        |
|----------------------------------|-------------------------------------------|
| Name, headline, tagline, status  | `profile`                                 |
| Photo / resume PDF               | `profile.photo`, `profile.resumePdf`      |
| Email, LinkedIn, GitHub          | `contact`                                 |
| About text and quick facts       | `about`                                   |
| Skills                           | `skills`                                  |
| The 6 big project cards          | `featuredProjects` (shown in this order)  |
| Small project cards              | `moreWork`                                |
| Training log (experience)        | `experience`                              |
| Education and certifications     | `education`, `certifications`             |
| Section titles and nav labels    | `sections`                                |
| Page title, description, URL     | `site`                                    |

**Placeholders:** any value written like `[SOMETHING]`, or an empty string `''`, counts as "not set".
The matching button, link, image or line is hidden on the site. Once you put a real value in,
it appears automatically.

**File paths** for things in `public/` are written without a leading slash, for example
`'resume/Saketh_Resume.pdf'`. That way they work on both Vercel and GitHub Pages.

## Add your photo, resume and screenshots

| What         | Put the file in     | Then set in `portfolio.js`                     |
|--------------|---------------------|------------------------------------------------|
| Photo        | `public/photo/`     | `profile.photo: 'photo/saketh.webp'`           |
| Resume PDF   | `public/resume/`    | `profile.resumePdf: 'resume/Saketh_Resume.pdf'` |
| Screenshots  | `public/projects/`  | `image: 'projects/luminalearn.webp'` on that project |

- **Photo:** square crop, about 600×600, `.webp` or `.jpg`.
- **Screenshots:** 16:9 (e.g. 1280×720), ideally `.webp` under 200 KB. They load lazily. Until you add one,
  the card shows a styled placeholder.
- **Resume:** when `resumePdf` is set, "Download Resume" shows up in the hero and the navbar.

## SEO and link previews

`<title>`, the meta description and the Open Graph / Twitter tags are filled in from `site` and `profile`
at build time (see `vite.config.js`), so link previews work without JavaScript.

- `public/og-image.png` (1200×630) is the preview image shown on LinkedIn, WhatsApp, etc.
  Replace it with your own if you like, keeping the same name and size.
- If the site moves (for example to Vercel), update `site.url` so the canonical and preview links point to the right place.

## Deploy

### Vercel

1. Go to https://vercel.com/new and import the `Klusaketh/Portfolio` repository.
2. Vercel detects Vite automatically (build command `npm run build`, output folder `dist`). Click **Deploy**.
3. Copy the URL Vercel gives you into `site.url` in `portfolio.js` and push. Every push to `main` redeploys.

### GitHub Pages (current live site)

The workflow in `.github/workflows/deploy.yml` builds the site and publishes it on every push to `main`.

One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Project structure

```
├── index.html                 # HTML shell (meta tags filled from portfolio.js at build time)
├── public/
│   ├── favicon.svg
│   ├── og-image.png           # link-preview image
│   ├── robots.txt
│   ├── photo/                 # your photo
│   ├── projects/              # project screenshots
│   └── resume/                # resume PDF
├── src/
│   ├── data/portfolio.js      # ← ALL content lives here
│   ├── components/            # Navbar, Hero, ParticleNetwork, ProjectCard, Contact, ...
│   ├── hooks/                 # theme + active-section hooks
│   ├── lib/utils.js           # placeholder check, asset paths, link helpers
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css              # theme colours (dark + light) and shared styles
├── tailwind.config.js
├── vite.config.js
└── .github/workflows/deploy.yml
```

## Performance and accessibility

- The particle canvas draws one still frame on load, starts animating once the browser is idle, and pauses
  when it is off-screen or the tab is hidden.
- `prefers-reduced-motion` turns off the particles and the motion effects.
- Fonts are self-hosted (Fontsource), images lazy-load, and the Framer Motion bundle is trimmed with `LazyMotion`.
- Semantic landmarks, alt text, visible keyboard focus, a skip link, and 44px touch targets.
- External links open in a new tab with `rel="noopener noreferrer"`.
- Lighthouse on the production build: 94+ performance on mobile, 100 on desktop, and 100 for accessibility,
  best practices and SEO.
