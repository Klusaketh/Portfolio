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

Edit `src/data/portfolio.js` for profile details, links, projects, skills, experience, education and site metadata. Empty links and bracketed placeholders are hidden. Use paths relative to `public/` without a leading slash.

- The hero and About section share `public/photo/saketh.webp`, a transparent portrait. Update the image preload in `index.html` if the filename changes.
- Projects use a screenshot when `image` is set. Otherwise `cover` selects one of six illustrations in `public/projects/covers.webp`, numbered 0–5 from the top left in reading order. With neither, a poster displays the project's short name and colour.
- `public/og-image.jpg` is the 1200 × 630 social preview. Refresh it when the hero design changes.
- Archivo is served locally. Its license is in `public/fonts/archivo-OFL.txt`.

## Interaction checks

- Select a floating cover or gallery card to open its project. Close with Escape, the close button or the backdrop.
- Try a horizontal swipe starting on a card and another starting between cards. Both should rotate the gallery. Vertical touch gestures should scroll the page.
- Use the previous and next controls or arrow keys with focus in the gallery. Check wraparound and switch to List for direct access to all projects.
- Pause motion from the hero or pause gallery rotation separately. Reduced motion preferences disable automatic motion and transitions.
- Cycle through Midnight, Ember, Redline, Meadow and Viridia. The choice persists when storage is available.
- Check the compact menu, portrait, project controls and bottom navigation in both portrait and landscape.
