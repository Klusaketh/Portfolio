# Saketh's portfolio

A responsive React and Vite portfolio for Paramkusam Saketha Sreevatsa.

[Visit the portfolio](https://klusaketh.github.io/Portfolio/)

## Local setup

Use Node.js 20 and npm. Run these commands from the project root.

```sh
npm ci
npm run dev
```

Run `npm run build` and `npm run preview` to check the production build. GitHub Actions builds and deploys the site to GitHub Pages on pushes to `main`. The relative asset paths also work at a domain root.

## Content and assets

Edit `src/data/portfolio.js` for profile details, links, projects, skills, story and site metadata. Empty links and bracketed placeholders are hidden. Use paths relative to `public/` without a leading slash.

- Give each project a unique `id` for direct links. Set `featured: true` for the three screenshot cards. Quick view lists all projects.
- `public/photo/saketh.webp` is the black and white portrait. `saketh-color.webp` is a tinted copy with the same size and crop, revealed by the pointer. Replace both together, and update the preload in `index.html` if the filename changes.
- Project cards show a screenshot when `image` is set. Otherwise `cover` selects one of six illustrations in `public/projects/covers.webp`, numbered 0–5 from the top left in reading order.
- `public/og-image.jpg` is the 1200 × 630 social preview. Refresh it when the hero design changes.
- Onest and JetBrains Mono are served locally. Their licenses are in `public/fonts`.

## Interaction checks

- Pull the lamp cord down, click it, or press Enter on it. Each switches between light and dark, and the choice persists when storage is available. On small screens the menu has the same switch.
- Switch between Grid and Quick view. Both should list every project and preserve direct demo and source links.
- Open a project by hash and check that the header does not cover the title.
- Open a case study and the ability card. Close each with Escape, the close button or the backdrop.
- Pause the role calendar. Reduced motion preferences disable automatic motion and transitions.
- Check the menu, projects, story and contact links in portrait and landscape.

## Portfolio maintenance

- Replace `public/resume/Saketh-Resume.pdf` when the resume changes. All resume buttons share one file. The WhatsApp destination comes from the contact phone number.
- The GitHub activity panel reads numeric levels from the public daily contribution SVG in Klusaketh/Klusaketh. A saved grid from the same source is shown when unavailable. No token is needed.
- Skills and WhatsApp marks in `public/skills.svg` are from [Simple Icons](https://simpleicons.org/) v13 and v11 (CC0). Trademarks belong to their respective owners.
