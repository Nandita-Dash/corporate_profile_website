# Deployment and maintenance

## Vercel

Import the repository, select the Next.js preset, add `.env.example` values in Project Settings, and deploy. Add the custom domain, follow Vercel’s DNS records, and verify HTTPS. Run the production build before merging.

## Operations

Keep Node/Next dependencies updated, review security headers after integrations, monitor Core Web Vitals and form delivery, and compress/replace media with approved WebP/AVIF assets. Verify sitemap and Search Console after launch. Back up PostgreSQL and restrict database credentials to server-side environments.
