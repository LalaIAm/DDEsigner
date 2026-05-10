# Deck Designer

Deck Designer is a Next.js 14 application for creating AI-assisted card decks. The local stack uses React, TypeScript, Tailwind CSS, shadcn/ui, Supabase for auth/data/storage, Convex for AI workflow orchestration, and Vercel for deployment.

## Prerequisites

- Node.js 20 or newer
- npm 10 or newer
- Docker Desktop for local Supabase
- A Convex account for `convex dev`
- Stripe, Resend, PostHog, and Mixpanel accounts when testing those integrations

## First-Time Setup

1. Install dependencies:

```bash
npm install
```

2. Create a local environment file:

```bash
copy .env.local.example .env.local
```

3. Start Supabase:

```bash
npm run supabase:start
```

4. Copy local Supabase values into `.env.local`.

Run:

```bash
npm run supabase:status
```

Use the API URL as `NEXT_PUBLIC_SUPABASE_URL`, the anon key as `NEXT_PUBLIC_SUPABASE_ANON_KEY`, the service role key as `SUPABASE_SERVICE_ROLE_KEY`, and the DB URL as `SUPABASE_DB_URL`.

5. Reset the local database to apply migrations and seed data:

```bash
npm run supabase:reset
```

The seed user is:

```text
email: demo@deckdesigner.local
password: password123
```

6. Start Convex:

```bash
npm run convex:dev
```

Follow the Convex CLI login/setup prompt. Copy the deployment URL into `NEXT_PUBLIC_CONVEX_URL` and the deployment name into `CONVEX_DEPLOYMENT`.

7. Fill optional service keys in `.env.local`:

```text
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
RESEND_API_KEY=
RESEND_FROM_EMAIL=
NEXT_PUBLIC_POSTHOG_KEY=
NEXT_PUBLIC_POSTHOG_HOST=
NEXT_PUBLIC_MIXPANEL_TOKEN=
AI_TEXT_PROVIDER_API_KEY=
AI_IMAGE_PROVIDER_API_KEY=
```

8. Start the app:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Development Commands

```bash
npm run dev              # Next.js dev server
npm run convex:dev       # Convex workflow dev server
npm run dev:all          # Next.js and Convex together
npm run build            # Production build
npm run lint             # Next.js ESLint rules
npm run typecheck        # TypeScript strict checking
npm run format           # Prettier write
npm run format:check     # Prettier check
npm run supabase:start   # Start local Supabase
npm run supabase:reset   # Apply migrations and seed data
npm run supabase:status  # Print local Supabase URLs and keys
npm run supabase:stop    # Stop local Supabase
```

## Repository Layout

```text
src/
  app/                 Next.js App Router routes
  components/          shadcn/ui and product components
  hooks/               React hooks
  lib/                 service clients, analytics, utilities
  pages/               page-level modules for workspace views
  prompts/             AI prompt templates
  types/               frontend database and domain types

convex/
  schema.ts            Convex workflow execution schema
  workflows/           AI workflow orchestration definitions
  actions/             Future provider action implementations

supabase/
  config.toml          Local Supabase CLI configuration
  migrations/          Database schema, RLS policies, storage buckets
  policies/            Policy notes
  seed.sql             Development seed data

shared/
  constants/           Framework-neutral constants
  types/               Types shared by frontend and workflows

docs/
  architecture.md      System architecture and data-flow documentation
```

## Supabase Data Model

The initial migration creates:

- `users`
- `decks`
- `cards`
- `style_bibles`
- `generations`
- `export_jobs`

RLS is enabled on all public tables. Users can only access their own rows. Deck-owned child records authorize through the parent deck. Storage buckets are private and expect object paths to begin with the authenticated user ID.

Local buckets:

- `generated-images`
- `approved-card-art`
- `reference-uploads`
- `deck-exports`

## Convex Workflow Model

Convex coordinates the AI pipeline:

1. user input
2. Style Bible generation
3. card concept creation
4. prompt engineering
5. image generation
6. quality evaluation
7. workspace management

Supabase remains the system of record. Convex stores workflow execution state and writes durable outputs back to Supabase.

## Tooling

- TypeScript strict mode is enabled in `tsconfig.json`.
- ESLint uses `next/core-web-vitals` and `next/typescript`.
- Prettier is configured through `.prettierrc`.
- Husky runs `lint-staged` before commits when the folder is a Git repository.

This directory was initialized before Git was present. After running `git init`, run:

```bash
npm run prepare
```

## Deployment

Deploy the Next.js app on Vercel and configure the same environment variables in the Vercel project settings. Convex deploys separately through:

```bash
npm run convex:deploy
```

Use Vercel preview deployments for branch review, Supabase migrations for database promotion, and Stripe webhook endpoints per environment.
