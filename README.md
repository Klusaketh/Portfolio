# Portfolio

A bold, single-page portfolio in the style of the "giant word behind the person" hero designs
(Creative Studio / Red Line / Grass-man / Viridia). Plain HTML + CSS + JS: no build step, no installs.

## Run it locally

Open `index.html` in your browser. Or, for a local server:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## How the hero effect works

Three layers are stacked with `z-index`:

1. **Background**: a colour gradient (`--hero-bg` in `style.css`)
2. **Giant word**: your name in huge type (`.giant`)
3. **Person**: a photo of you **with the background removed** (`.person`), sitting on top of the word

Because the photo has a transparent background, your head and shoulders cover part of the letters,
which is what makes it look "3D". The mouse moves the word and the photo in opposite directions (parallax).

## What's in it

- Hero entrance: the name rises letter by letter, then the portrait and cards fade in
- Mouse and scroll parallax on the name and the portrait
- Custom cursor that turns into a "View" bubble over projects, and magnetic buttons (desktop)
- Project cards with a light that follows the mouse and a slight 3D tilt
- Service rows that fill with colour on hover, plus a four-step process
- Floating menu at the bottom that appears after the hero and shows which section you're in
- Four colour palettes (dots in the top bar, or the round button in the floating menu), remembered per visitor
- Copy-email button, film-grain texture, scroll reveals, reduced-motion support, works on phones

## Make it yours (6 steps)

1. **Your photo:** take a waist-up photo against a plain wall with good lighting. Remove the background
   (remove.bg, Canva "BG Remover", Photoshop "Remove Background", or `rembg` in Python).
   Export it as a **PNG** and save it as `assets/me.png`.
   In `index.html`, change `src="assets/me.svg"` to `src="assets/me.png"`.
2. **Your name:** replace `SAKETH` / `Saketh` in `index.html` (hero `.giant`, about, footer, `<title>`).
3. **Your text:** edit the headline, role, stats, projects, services and the about paragraph.
4. **Your links:** replace `you@example.com` and the LinkedIn / Instagram `#` links.
5. **Your colours:** pick a default palette on `<html data-palette="ember">`
   (`ember`, `redline`, `meadow`, `viridia`), or edit the colour variables at the top of `style.css`.
6. **Your projects:** swap the four sample projects for real ones, then delete the `Sample` chips
   and the "Projects marked Sample are placeholders" line in the footer.

To show real project screenshots, replace the `<span>` inside a `.work-thumb` with
`<img src="assets/project1.jpg" alt="...">` and give the image `width:100%;height:100%;object-fit:cover`.

## Put it online for free (GitHub Pages)

1. Merge this into your `main` branch.
2. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   choose `main` and `/ (root)`, then **Save**.
3. After a minute your site is live at `https://<your-username>.github.io/<repo-name>/`.

Netlify or Vercel also work: drag the folder in, or connect the repo.
