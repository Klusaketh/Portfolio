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

Edit `src/data/portfolio.js` for profile details, links, doors, projects, skills, story and site metadata. Empty links and bracketed placeholders are hidden. Use paths relative to `public/` without a leading slash.

- `rooms` defines the doors. Each project's `room` puts it behind one of them. Rooms have their own address, such as `#/machine-learning`.
- `public/photo/saketh.webp` is the black and white portrait. `saketh-color.webp` is a tinted copy for the skills card. Replace both together, and update the preload in `index.html` if the filename changes.
- Project cards show a screenshot when `image` is set. Otherwise `cover` selects one of six illustrations in `public/projects/covers.webp`, numbered 0–5 from the top left in reading order.
- `public/og-image.jpg` is the 1200 × 630 social preview. Refresh it when the hero design changes.
- Onest and JetBrains Mono are served locally. Their licenses are in `public/fonts`.

## Interaction checks

- Pull down or tap the cord at the top. The bottom colour wheel advances the same sequence of Midnight, Ember, Redline, Meadow, Viridia and Ivory. Check that one gesture advances only once and the selection survives a reload.
- Scroll down to reveal the floating navigation. On narrow screens swipe the links horizontally or use the arrow. The home and palette controls stay in reach.
- Use View All Projects to browse the full list. Opening a case study and closing it should return to the same project.
- Hover a door to see what is inside, then click to walk through. "Back to the doors" returns to the same door. Check the browser's back and forward buttons too.
- Check that cards in a room stack while scrolling, including cards taller than the screen.
- Open a case study and the ability card. Close each with Escape, the close button or the backdrop.
- Pause the role calendar. Reduced motion preferences disable automatic motion, the door zoom and transitions.
- Check the bottom navigation, doors, story and contact links in portrait and landscape.

## Portfolio maintenance

- Replace `public/resume/Saketh-Resume.pdf` when the resume changes. All resume buttons share one file. The WhatsApp destination comes from the contact phone number.
- The GitHub activity panel reads numeric levels from the public daily contribution SVG in Klusaketh/Klusaketh. A saved grid from the same source is shown when unavailable. No token is needed.
- Skills and WhatsApp marks in `public/skills.svg` are from [Simple Icons](https://simpleicons.org/) v13 and v11 (CC0). Trademarks belong to their respective owners.
