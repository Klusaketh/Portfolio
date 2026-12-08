# Saketh's Portfolio

One-page portfolio for **Paramkusam Saketha Sreevatsa (Saketh)**, aspiring AI/ML engineer.

Poster-style design: the name **SAKETH** set huge behind a cut-out figure, glass cards, a pill navbar
and four colour palettes (Ember, Redline, Meadow, Viridia) that visitors can switch between. Below the
hero: top projects, skills, experience and education, about, and contact.

Built with **React + Vite** and plain CSS.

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

| To change...                         | Edit this export in `portfolio.js`  |
|--------------------------------------|-------------------------------------|
| Name, giant word, tagline, photo     | `profile`                           |
| Hero text, the two stat cards        | `hero`                              |
| Email, LinkedIn, GitHub              | `contact`                           |
| Top projects (first one shown large) | `projects`                          |
| Skills                               | `skills`                            |
| Experience, education, certificates  | `experience`, `education`, `certifications` |
| About text and tools                 | `about`                             |
| Scrolling strip under the hero       | `marquee`                           |
| Section titles and nav labels        | `sections`                          |
| Page title, description, URL, default palette | `site`                     |

**Placeholders:** any value written like `[SOMETHING]`, or an empty string `''`, counts as "not set".
The matching button, link, image or line is hidden on the site. Once you put a real value in,
it appears automatically. For example, set `live` on RIDO to its demo URL and a **Live demo** button appears.

**File paths** for things in `public/` are written without a leading slash, for example
`'resume/Saketh_Resume.pdf'`. That way they work on both Vercel and GitHub Pages.

## Add your photo, resume and screenshots

| What         | Put the file in     | Then set in `portfolio.js`                      |
|--------------|---------------------|-------------------------------------------------|
| Photo        | `public/photo/`     | `profile.photo: 'photo/saketh.png'`             |
| Resume PDF   | `public/resume/`    | `profile.resumePdf: 'resume/Saketh_Resume.pdf'` |
| Screenshots  | `public/projects/`  | `image: 'projects/luminalearn.webp'` on that project |

- **Photo:** a waist-up photo with the background removed (transparent `.png` or `.webp`), about
  1000 px tall. It stands in front of the giant name. Until you add one, the illustrated figure
  (`public/me.svg`) is shown.
- **Screenshots:** 16:10 (e.g. 1280×800), ideally `.webp` under 200 KB. Until you add one, the card
  shows a coloured poster with the project's word.
- **Resume:** when `resumePdf` is set, a Resume button shows up in the hero and the contact section.

## SEO and link previews

`<title>`, the meta description and the Open Graph / Twitter tags are filled in from `site` and `profile`
at build time (see `vite.config.js`), so link previews work without JavaScript.

- `public/og-image.jpg` (1200×630) is the preview image shown on LinkedIn, WhatsApp, etc.
- If the site moves (for example to Vercel), update `site.url`.

## Deploy

### GitHub Pages (current live site)

The workflow in `.github/workflows/deploy.yml` builds the site and publishes it on every push to `main`.

One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

### Vercel

1. Go to https://vercel.com/new and import the `Klusaketh/Portfolio` repository.
2. Vercel detects Vite automatically (build command `npm run build`, output folder `dist`). Click **Deploy**.
3. Copy the URL Vercel gives you into `site.url` in `portfolio.js` and push.

## Project structure

```
├── index.html                 # HTML shell (meta tags filled from portfolio.js at build time)
├── public/
│   ├── favicon.svg
│   ├── og-image.jpg           # link-preview image
│   ├── me.svg                 # placeholder figure until you add your photo
│   ├── robots.txt
│   ├── photo/  projects/  resume/
├── src/
│   ├── data/portfolio.js      # ← ALL content lives here
│   ├── components/            # Hero, Marquee, Projects, Skills, Journey, About, Contact, Dock
│   ├── hooks/                 # palette, scroll state, motion effects
│   ├── lib/utils.js           # placeholder check, asset paths, link helpers
│   ├── styles.css             # the four palettes and all styles
│   ├── App.jsx
│   └── main.jsx
├── vite.config.js
└── .github/workflows/deploy.yml
```

## Motion and accessibility

- Hero letters rise in on load; the giant word and the figure move with the mouse and on scroll.
- Custom cursor, magnetic buttons and tilting project cards on desktop only.
- Sections fade up as they scroll in. Content is never hidden where the browser doesn't support it.
- `prefers-reduced-motion` turns all of the motion off.
- Semantic landmarks, alt text, visible keyboard focus, a skip link and 44px touch targets.
- External links open in a new tab with `rel="noopener noreferrer"`.
