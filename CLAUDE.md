# Hikking

Hiking portfolio web app — users create public profiles showcasing their mountain adventures.

## Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Auth & Storage:** Supabase
- **ORM:** Prisma 7
- **Database:** PostgreSQL (Supabase)

## Commands

- `npm run dev` — start dev server
- `npm run build` — production build
- `npx prisma migrate dev --name <name>` — create/apply migration
- `npx prisma generate` — regenerate Prisma client

## Project Structure

- `src/app/(auth)/` — login, register pages
- `src/app/(main)/` — authenticated pages (dashboard, new-hike)
- `src/app/u/[username]/` — public profile and hike detail
- `src/app/api/` — API routes (auth/register, hikes)
- `src/components/` — shared components
- `src/lib/` — db client, supabase clients
- `src/generated/prisma/` — auto-generated, do not edit
- `prisma/schema.prisma` — database schema

## Conventions

- File naming: kebab-case
- Prisma 7: uses adapter pattern, config in `prisma.config.ts`
- DB connection: `DIRECT_URL` (port 5432) for migrations, `DATABASE_URL` (pooler 6543) for runtime
- Supabase email confirmation is disabled
