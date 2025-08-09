Azadi — Multilingual Menu & Dashboard
====================================

Tech: Next.js App Router, TailwindCSS, Framer Motion, Prisma + MySQL, NextAuth, next-intl.

Quick start (Windows)
---------------------
1. Install Node LTS and MySQL (create DB `azadi`).
2. Copy `.env.example` to `.env` and edit credentials.
3. Install deps: `npm i`.
4. Prisma generate/migrate: `npm run prisma:generate && npm run prisma:migrate`.
5. Seed DB: `npm run db:seed`.
6. Dev: `npm run dev` → open `http://localhost:3000`.

Locales
-------
- English `/en` (LTR)
- العربية `/ar` (RTL)
- کوردی `/ku` (RTL)

Docs
----
- See `AZADI_PLAN.md` for full architecture, schema, routes, and design.
