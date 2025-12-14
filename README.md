# Biji Knowledge

Minimal foundation for the Linear-style knowledge base product.

## Quick start

1. Copy `.env.example` into `.env.local` and fill in your Supabase/project URLs + keys.
2. `pnpm install`
3. `pnpm dev`

Supabase session cookies and middleware are wired up, so you can log in and hit the `/api/health` route right away.

## Environment variables

See `.env.example` for the values that need to be set. The file also explains where to locate each key inside the Supabase dashboard (Settings → API, Database, General).

## Health check

`,GET /api/health` runs `SELECT 1` via Drizzle/`postgres` and reports `{ ok: true, data: { db: "ok" } }` when the database is reachable.
