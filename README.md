# Outpro.India corporate profile

A premium, responsive Next.js corporate profile built from the supplied project specification. Company-specific facts are intentionally represented as clearly editable placeholders because the specification does not provide approved service names, team details, project information, testimonials, or contact details.

## Run locally

1. Install Node.js 20+.
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL`.
3. Run `npm install` and `npm run dev`.
4. Open `http://localhost:3000`.

Useful checks: `npm run typecheck`, `npm run build`. `npm run lint` is retained for compatibility; Next.js 15 projects should use the build/typecheck checks as the primary gate.

## Architecture

- `app/`: App Router pages, metadata, sitemap/robots, and the lead API route.
- `components/`: reusable navigation, footer, cards, headings, and form UI.
- `content/`: typed editable placeholder content; this is the current content source.
- `lib/`: validation and future persistence/integration helpers.
- `prisma/`: PostgreSQL-ready schema for future CMS/admin activation.
- `public/images/`: lightweight SVG placeholders that can be replaced with optimized approved media.
- `docs/`: design system, API, deployment, and editorial handoff.

The current implementation intentionally uses static content for speed and simplicity. The Prisma schema provides the migration path to database-backed content, and the API route is the seam for persistence or CRM forwarding.

## Production

Run `npm run build`, then deploy to Vercel. Add the environment variables from `.env.example`, connect a managed PostgreSQL database if dynamic content is enabled, and attach the custom domain in Vercel. Vercel provisions SSL; DNS uses the records shown in the Vercel domain panel. Google Search Console is ready through the generated sitemap and can be connected after domain verification. GA4 can be added using `NEXT_PUBLIC_GA_ID` through a small analytics component without exposing secrets.

## Content editing

Until an admin/CMS is approved, edit `content/site.ts`. Replace only approved copy and media. Do not publish placeholder text. A future admin panel can map directly to the Prisma models without changing public route structure.

Optional CRM, chat, and newsletter services are not enabled. Their provider names/webhooks are reserved in environment variables and should be implemented behind server-side adapters when confirmed.
