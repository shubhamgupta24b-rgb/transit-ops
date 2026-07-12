# TransitOps

Fleet operations platform for managing vehicles, drivers, trips, maintenance, fuel logs, and expenses.

## Assumptions (§0)

1. **Single fleet operator** — the system serves one organization; multi-tenancy is out of scope.
2. **One active trip per vehicle and per driver** — a vehicle or driver cannot be assigned to more than one `SCHEDULED` or `IN_PROGRESS` trip at a time.
3. **Only `ACTIVE` drivers are assignable** — drivers with `INACTIVE`, `ON_LEAVE`, or `SUSPENDED` status cannot be assigned new trips.
4. **Vehicle status gates trip assignment** — only `AVAILABLE` vehicles can be assigned; `MAINTENANCE` and `IN_USE` vehicles are blocked.
5. **All monetary values are in INR (₹)** — fuel logs, maintenance costs, and expenses use a single currency with no conversion.

## Structure

```
transitops/
├── apps/
│   ├── web/          # React + Tailwind frontend (Vite)
│   └── api/          # Express backend (Bun)
├── packages/
│   ├── db/           # Prisma schema + client
│   ├── shared/       # types, enums, zod schemas
│   ├── ui/           # shared UI components (optional)
│   └── config/       # eslint + tsconfig
```

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) 1.3+
- [Docker](https://www.docker.com/) (for local PostgreSQL)

### Setup

```sh
bun install
cp .env.example .env
cp .env packages/db/.env
bun run db:up
bun run db:generate
bun run db:migrate
bun run db:seed
```

PostgreSQL runs via Docker Compose on `localhost:5433` with database `transitops` (user/password: `transitops` / `transitops`). Override `DATABASE_URL` in `.env` if you use a different Postgres instance.

### Development

```sh
bun run dev
```

- Web: http://localhost:3000
- API: http://localhost:3001

### Demo Users

| Role          | Email                       | Password     |
|---------------|-----------------------------|--------------|
| Admin         | admin@transitops.local      | password123  |
| Fleet Manager | manager@transitops.local    | password123  |
| Dispatcher    | dispatcher@transitops.local | password123  |
| Accountant    | accountant@transitops.local | password123  |

## Scripts

| Command            | Description                    |
|--------------------|--------------------------------|
| `bun run dev`      | Start web + api in parallel    |
| `bun run build`    | Build all packages             |
| `bun run lint`     | Lint all packages              |
| `bun run db:up`    | Start PostgreSQL (Docker)      |
| `bun run db:migrate` | Run Prisma migrations        |
| `bun run db:seed`  | Seed demo users and sample data|