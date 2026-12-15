// Public address of the site, used for SEO, the sitemap and link previews.
// 1. NEXT_PUBLIC_SITE_URL if set (e.g. a custom domain)
// 2. otherwise Vercel's production address (set automatically on Vercel)
// 3. otherwise localhost for local development
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000');
