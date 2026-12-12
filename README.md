# Paulo Figueroa — Portfolio

Next.js (App Router) portfolio. No UI libraries — plain React + CSS.

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
```

## Edit content
All text (services, stack, projects, process, strengths, contact links) lives in `lib/data.js`.
Styles / design tokens: `app/globals.css`.

## Contact form (email delivery)
The form posts to `/api/contact`, which sends email through [Resend](https://resend.com).
1. Create a free Resend account (sign up with pauloofigueroa@gmail.com) and create an API key.
2. Locally: copy `.env.example` to `.env.local` and set `RESEND_API_KEY`.
3. On Vercel: Project → Settings → Environment Variables → add `RESEND_API_KEY`
   (optionally `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `NEXT_PUBLIC_SITE_URL`).

Without a key, the form shows an error state with a direct email link.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. On vercel.com → Add New → Project → import the repo (framework auto-detected: Next.js).
3. Add the environment variables above, then Deploy.
