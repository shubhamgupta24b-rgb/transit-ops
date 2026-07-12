# TransitOps — AI Coding Rules

## Architecture

- **Monorepo** managed with Turborepo and Bun workspaces.
- **`packages/db`** is the single source of truth for the database schema (Prisma).
- **`packages/shared`** is the single source of truth for enums, types, and Zod schemas.
- **`apps/api`** — Express on Bun. Routes are thin; controllers handle HTTP only; **all business rules live in `services/`**.
- **`apps/web`** — React + Vite + Tailwind. Validation schemas re-export from `@transit-ops/shared/schemas`.

## Rules

1. Never duplicate enums — import from `@transit-ops/shared/enums` (web mirrors via `src/lib/enums.ts`).
2. Never duplicate Zod schemas — import from `@transit-ops/shared/schemas` (api: `validators/`, web: `validations/`).
3. Prisma schema enums must match `packages/shared/enums` exactly.
4. Business logic belongs in `apps/api/src/services/`, not controllers or routes.
5. Use RBAC middleware (`requireRoles`) for protected endpoints.
6. One service file per resource in both `apps/api/src/services/` and `apps/web/src/services/`.

## Stack

- Runtime: Bun
- API: Express + JWT + Zod
- DB: Prisma + Postgres (dev)
- Web: React 19 + Vite + Tailwind CSS v4 + React Router