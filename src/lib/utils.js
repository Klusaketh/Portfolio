// A value is "set" when it is a non-empty string that is not a [PLACEHOLDER].
export const isSet = (v) => typeof v === 'string' && v.trim() !== '' && !/^\[.*\]$/.test(v.trim())

// Resolve a file in /public so it works with any base path (Vercel or GitHub Pages).
export const asset = (path) => import.meta.env.BASE_URL + String(path).replace(/^\/+/, '')

// Pretty-print a URL for display: drop protocol, www and trailing slash.
export const prettyUrl = (url) => url.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '')

// Props for links that leave the site.
export const external = { target: '_blank', rel: 'noopener noreferrer' }
