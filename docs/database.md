# Database

The Prisma schema defines the minimum normalized model: users, services, projects, project media, testimonials, team members, and leads. Project-to-media is one-to-many. All public content records use unique slugs where routes need them.

After setting `DATABASE_URL`, run `npx prisma migrate dev --name init` locally or `npx prisma migrate deploy` in production. Seed approved records through a reviewed script or CMS workflow. Do not seed placeholder records into a public production database.
