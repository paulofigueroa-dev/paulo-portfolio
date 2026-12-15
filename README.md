# Paulo Figueroa — Portfolio

Next.js (App Router) portfolio. No UI libraries — plain React + CSS.

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
```

## Edit content
All text (services, stack, projects, process, contact links and phone number) lives in `lib/data.js`.
Profile photo: `public/paulo.jpg` (used in the hero, About section and link preview).
Styles / design tokens: `app/globals.css`.

## Contact
The contact section links to Email, WhatsApp and Viber. There is no contact form, so no email service is needed.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. On vercel.com → Add New → Project → import the repo (framework auto-detected: Next.js).
3. Deploy. No environment variables are required.
