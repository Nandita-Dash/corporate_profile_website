# Editorial / admin manual

The current release uses a safe file-based content workflow because no approved CMS requirements or credentials were supplied. Edit `content/site.ts`, replace bracketed placeholders with approved facts, update image assets under `public/images`, run typecheck/build, and deploy.

The Prisma schema is the planned content-management boundary for services, projects, testimonials, team, and leads. An authenticated admin UI should be added only after the content owners confirm roles, approval workflow, media storage, and retention policy. The lead form is managed through `/api/leads`; connect persistence before launch.
