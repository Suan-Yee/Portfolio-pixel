# Suan Yee Aung Portfolio

Standalone Next.js version prepared for Vercel. All portfolio content, desktop interactions, wallpaper, mobile layout, and original CV download are included.

## Run and deploy

- npm ci
- npm run dev
- npm run typecheck
- npm run build
- vercel --prod

Vercel uses the Next.js preset and serves the static export in out/. No environment variables, Cloudflare services, database, or ChatGPT sign-in are required.

The contact form opens an email draft; it does not send messages through a server. Edit lib/portfolio.ts to update the CV content and contacts.

For Git-based deployments, push this directory as the repository root, import that repository in Vercel, and retain the settings in vercel.json. Future pushes can trigger deployments.
