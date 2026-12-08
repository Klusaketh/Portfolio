import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { site, profile } from './src/data/portfolio.js'

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Injects <title>, description and Open Graph tags from src/data/portfolio.js into index.html,
// so search engines and link previews see them without running JavaScript.
function seoFromData() {
  return {
    name: 'seo-from-data',
    transformIndexHtml(html) {
      const og = site.url + site.ogImage
      return html
        .replace('%SITE_TITLE%', esc(site.title))
        .replace(/%SITE_DESCRIPTION%/g, esc(site.description))
        .replace(/%SITE_URL%/g, esc(site.url))
        .replace(/%OG_IMAGE%/g, esc(og))
        .replace(/%OG_TITLE%/g, esc(`${profile.displayName} | ${profile.headline}`))
        .replace(/%THEME_COLOR%/g, esc(site.themeColor))
    },
  }
}

export default defineConfig({
  // Relative base: the same build works on Vercel (/) and GitHub Pages (/Portfolio/).
  base: './',
  plugins: [react(), seoFromData()],
})
