# Financy — Personal Finance Manager

A full-stack personal finance app: users sign up, record income and expense transactions, organize them into custom categories, and see an overview of their balance. The backend is a GraphQL API (Apollo Server + TypeGraphQL + Prisma); the frontend is a React 19 SPA.

Built as the hands-on challenge for Phase 3 of Rocketseat's Tech Developer 360º postgraduate program. Design: [Figma](https://www.figma.com/community/file/1580994817007013257).

## Features

- **Authentication**: register and log in (`register` / `login` mutations). Passwords are hashed with bcrypt and sessions use JWT. Protected resolvers sit behind an `IsAuth` middleware.
- **Transactions**: create, update, delete, list and get by id. Each transaction has an amount, description, date, type and category.
- **Categories**: per-user CRUD with name, description, icon and color. Computed fields give each category's transaction count and total amount.
- **Dashboard**: an overview of balance, income and expenses.
- **Filtering** (frontend): filter transactions by search text, type, category and period.
- **Profile**: edit the user's profile.
- Protected and public routes on the client, with auth state kept in Zustand.

## Tech Stack

| Layer | Technologies |
|---|---|
| Backend | Node.js, TypeScript, Express 5, Apollo Server 5, TypeGraphQL, Prisma 7 (SQLite via better-sqlite3), JSON Web Tokens, bcryptjs |
| Frontend | React 19, TypeScript, Vite 7, Apollo Client 4, Tailwind CSS 4, shadcn/ui (Radix UI), Zustand, React Router 7, Sonner |

## Getting Started

**Requirements:** Node.js 20+ and npm.

### Backend (GraphQL API at http://localhost:4000/graphql)

```bash
cd backend
npm install
cp .env.example .env   # fill in JWT_SECRET and DATABASE_URL (e.g. file:./dev.db)
npm run migrate        # prisma migrate dev
npm run dev            # tsx watch src/index.ts
```

Other scripts: `npm run generate` regenerates the Prisma client. `package.json` also defines `npm run seed`, but that script needs a `prisma/seed.ts` file that isn't in the repository yet.

### Frontend

```bash
cd frontend
npm install
cp .env.example .env   # VITE_BACKEND_URL=http://localhost:4000/graphql
npm run dev
```

Other scripts: `build`, `preview`, `lint`.

## Environment Variables

| App | Variable | Description |
|---|---|---|
| backend | `JWT_SECRET` | Secret used to sign JWTs |
| backend | `DATABASE_URL` | Prisma/SQLite connection string |
| frontend | `VITE_BACKEND_URL` | GraphQL endpoint URL |

## Project Structure

```
backend/
  prisma/            # schema.prisma, migrations
  src/
    dtos/            # GraphQL input/output types
    graphql/         # context and @GqlUser decorator
    middlewares/     # IsAuth
    models/          # User, Category, Transaction object types
    resolvers/       # auth, user, category, transaction
    services/        # business logic (Prisma)
    index.ts         # Express + Apollo bootstrap
  schema.graphql     # generated schema
frontend/
  src/
    components/      # layout, shadcn/ui components
    lib/graphql/     # Apollo client, queries, mutations
    pages/           # Login, Cadastro (sign-up), Dashboard, Transacoes, Categorias, Perfil
    stores/          # Zustand auth store
```
