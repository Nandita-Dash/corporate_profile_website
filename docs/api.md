# API documentation

## POST `/api/leads`

Accepts JSON: `name` (required, 2–80 chars), `email` (required, valid email), `phone`, `company`, `service`, `message` (required, 10–2000 chars), and hidden `website` honeypot. Invalid input returns `400`; valid input returns `201` with `{ "ok": true }`. Honeypot submissions return a neutral success response.

The route currently logs the validated event as a safe integration seam. Before production lead handling, connect Prisma persistence and/or a server-side CRM adapter, add rate limiting, and configure transactional email. Never add provider secrets to client code.
