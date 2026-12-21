// Public address of the site, used for link previews, canonical URLs and the
// sitemap. Set NEXT_PUBLIC_SITE_URL once a custom domain is connected; on
// Vercel the production address is picked up automatically until then.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelHost ? `https://${vercelHost}` : "http://localhost:3000")
).replace(/\/$/, "")
