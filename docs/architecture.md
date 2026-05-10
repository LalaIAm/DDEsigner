# Deck Designer System Architecture

## Goal

Deck Designer is a React web application for designing themed card decks. The system turns a user's deck idea into a repeatable creative pipeline: user input, Style Bible generation, card concept creation, prompt engineering, image generation, quality evaluation, and workspace management.

## High-Level Architecture

```mermaid
flowchart LR
  User["User"]
  Browser["React Frontend\n/src"]
  SupabaseAuth["Supabase Auth"]
  SupabaseDb["Supabase Postgres\n/supabase"]
  SupabaseStorage["Supabase Storage\nGenerated images and exports"]
  Convex["Convex Workflows\n/convex"]
  AIProviders["AI Providers\nLLM + Image Models"]
  Stripe["Stripe\nPayments and billing"]
  Resend["Resend\nEmail notifications"]
  Analytics["PostHog or Mixpanel\nProduct analytics"]
  Vercel["Vercel\nHosting, previews, env vars"]

  User --> Browser
  Browser --> SupabaseAuth
  Browser --> SupabaseDb
  Browser --> SupabaseStorage
  Browser --> Convex
  Browser --> Analytics

  Convex --> AIProviders
  Convex --> SupabaseDb
  Convex --> SupabaseStorage
  Convex --> Resend
  Convex --> Analytics

  Stripe --> SupabaseDb
  Stripe --> Resend

  Vercel --> Browser
  Vercel --> Convex
```

## Repository Structure

```text
deck-designer/
  convex/
    _generated/
    actions/
      generateStyleBible.ts
      createCardConcepts.ts
      engineerPrompts.ts
      generateImages.ts
      evaluateQuality.ts
      exportDeck.ts
    workflows/
      deckGenerationWorkflow.ts
      exportWorkflow.ts
    schema.ts
    http.ts
    README.md

  docs/
    architecture.md

  src/
    components/
      auth/
      billing/
      cards/
      deck/
      generation/
      layout/
      workspace/
      ui/
    hooks/
      useAuth.ts
      useDeck.ts
      useGenerationStatus.ts
      useWorkspace.ts
    lib/
      analytics/
        client.ts
        events.ts
      convex/
        client.ts
      resend/
        templates.ts
      storage/
        images.ts
      stripe/
        client.ts
      supabase/
        client.ts
        auth.ts
        queries.ts
      utils/
        ids.ts
        dates.ts
    pages/
      Dashboard.tsx
      DeckEditor.tsx
      Login.tsx
      Pricing.tsx
      Workspace.tsx
    prompts/
      styleBible.md
      cardConcepts.md
      imagePrompt.md
      qualityEvaluation.md
    styles/
    types/
      deck.ts
      generation.ts
      integrations.ts
      user.ts
    App.tsx
    main.tsx

  supabase/
    migrations/
      0001_initial_schema.sql
    policies/
      decks.sql
      cards.sql
      generations.sql
      storage.sql
    seed.sql
    README.md

  shared/
    types/
      deck.ts
      generation.ts
      workflow.ts
    constants/
      generation.ts
      plans.ts
```

## Responsibility Boundaries

`/src` owns the browser experience: authentication screens, deck workspace, generation status, billing views, export controls, and client-side analytics events.

`/convex` owns long-running AI orchestration: breaking generation into steps, retrying provider calls, recording progress, evaluating quality, and notifying the frontend when a workflow changes state.

`/supabase` owns durable relational data, row-level security policies, storage buckets, and database migrations.

`/shared` owns framework-neutral TypeScript types and constants used by both the frontend and workflow code.

## Data Flow

```mermaid
sequenceDiagram
  participant U as User
  participant UI as React Frontend
  participant SB as Supabase
  participant CX as Convex Workflow
  participant AI as AI/Image Providers
  participant FS as File Storage
  participant QA as Quality Evaluation

  U->>UI: Enter deck theme, audience, card count, style direction
  UI->>SB: Save deck draft and workspace settings
  UI->>CX: Start deckGenerationWorkflow(deckId)
  CX->>AI: Generate Style Bible
  AI-->>CX: Style Bible text and constraints
  CX->>SB: Persist style_bibles row
  CX->>AI: Create card concepts from Style Bible
  AI-->>CX: Card concept list
  CX->>SB: Insert cards as draft concepts
  CX->>AI: Engineer image prompts per card
  AI-->>CX: Positive/negative prompts and model settings
  CX->>AI: Generate images
  AI-->>CX: Image artifacts
  CX->>FS: Store generated images
  CX->>QA: Evaluate image quality and style consistency
  QA-->>CX: Scores, failures, retry recommendations
  CX->>SB: Update generations, cards, workspace state
  UI->>SB: Subscribe/query latest workspace data
  UI-->>U: Show editable deck workspace
```

### Pipeline Stages

1. User input: The frontend captures the deck concept, target audience, size, tone, art direction, and constraints.
2. Style Bible generation: Convex calls the LLM provider to create reusable visual, tonal, layout, and naming rules.
3. Card concept creation: Convex expands the deck brief and Style Bible into individual card ideas.
4. Prompt engineering: Convex converts each card concept into model-ready prompts, negative prompts, aspect ratio, seed strategy, and metadata.
5. Image generation: Convex submits prompts to the selected image provider and stores returned assets in Supabase Storage or a dedicated object store.
6. Quality evaluation: Convex scores each result for prompt match, style consistency, text safety, composition, and export readiness.
7. Workspace management: The frontend lets users edit cards, rerun weak generations, organize versions, and export finished decks.

## Database Tables

### `users`

Stores application profile data linked to Supabase Auth.

| Column               | Type                   | Notes                                    |
| -------------------- | ---------------------- | ---------------------------------------- |
| `id`                 | `uuid primary key`     | Matches `auth.users.id`                  |
| `email`              | `text not null`        | From auth provider                       |
| `display_name`       | `text`                 | Editable profile field                   |
| `plan`               | `text not null`        | `free`, `pro`, `studio`, or `enterprise` |
| `stripe_customer_id` | `text unique`          | Stripe customer mapping                  |
| `created_at`         | `timestamptz not null` | Default `now()`                          |
| `updated_at`         | `timestamptz not null` | Maintained by trigger                    |

### `decks`

Stores top-level deck projects and workspace state.

| Column                  | Type                        | Notes                                                                |
| ----------------------- | --------------------------- | -------------------------------------------------------------------- |
| `id`                    | `uuid primary key`          | Deck identifier                                                      |
| `user_id`               | `uuid references users(id)` | Owner                                                                |
| `title`                 | `text not null`             | User-facing deck name                                                |
| `brief`                 | `jsonb not null`            | Theme, audience, constraints, card count                             |
| `status`                | `text not null`             | `draft`, `generating`, `review`, `exporting`, `complete`, `archived` |
| `active_style_bible_id` | `uuid`                      | Current approved Style Bible                                         |
| `created_at`            | `timestamptz not null`      | Default `now()`                                                      |
| `updated_at`            | `timestamptz not null`      | Maintained by trigger                                                |

### `style_bibles`

Stores the canonical creative system for a deck.

| Column                 | Type                        | Notes                                                |
| ---------------------- | --------------------------- | ---------------------------------------------------- |
| `id`                   | `uuid primary key`          | Style Bible identifier                               |
| `deck_id`              | `uuid references decks(id)` | Parent deck                                          |
| `version`              | `integer not null`          | Incremented on regeneration                          |
| `content`              | `jsonb not null`            | Palette, art direction, layout rules, language rules |
| `source_generation_id` | `uuid`                      | Generation that produced it                          |
| `approved_at`          | `timestamptz`               | Set when user accepts it                             |
| `created_at`           | `timestamptz not null`      | Default `now()`                                      |

### `cards`

Stores individual card concepts, prompts, selected assets, and review state.

| Column                   | Type                        | Notes                                                           |
| ------------------------ | --------------------------- | --------------------------------------------------------------- |
| `id`                     | `uuid primary key`          | Card identifier                                                 |
| `deck_id`                | `uuid references decks(id)` | Parent deck                                                     |
| `position`               | `integer not null`          | Card order                                                      |
| `title`                  | `text not null`             | Card name                                                       |
| `concept`                | `jsonb not null`            | Meaning, visual idea, symbolism, constraints                    |
| `prompt`                 | `jsonb`                     | Positive prompt, negative prompt, model settings                |
| `selected_generation_id` | `uuid`                      | Approved image generation                                       |
| `status`                 | `text not null`             | `concept`, `prompted`, `generating`, `needs_review`, `approved` |
| `created_at`             | `timestamptz not null`      | Default `now()`                                                 |
| `updated_at`             | `timestamptz not null`      | Maintained by trigger                                           |

### `generations`

Tracks AI workflow runs and generated assets.

| Column          | Type                        | Notes                                                        |
| --------------- | --------------------------- | ------------------------------------------------------------ |
| `id`            | `uuid primary key`          | Generation identifier                                        |
| `deck_id`       | `uuid references decks(id)` | Parent deck                                                  |
| `card_id`       | `uuid references cards(id)` | Null for deck-level generations                              |
| `workflow_id`   | `text`                      | Convex workflow/run identifier                               |
| `type`          | `text not null`             | `style_bible`, `concepts`, `prompt`, `image`, `quality_eval` |
| `provider`      | `text not null`             | LLM or image vendor                                          |
| `input`         | `jsonb not null`            | Sanitized provider input                                     |
| `output`        | `jsonb`                     | Sanitized provider output                                    |
| `asset_url`     | `text`                      | Storage URL for generated image or export                    |
| `quality_score` | `numeric`                   | Normalized evaluation score                                  |
| `status`        | `text not null`             | `queued`, `running`, `succeeded`, `failed`, `cancelled`      |
| `error`         | `jsonb`                     | Provider or workflow error details                           |
| `created_at`    | `timestamptz not null`      | Default `now()`                                              |
| `completed_at`  | `timestamptz`               | Set on terminal state                                        |

### `export_jobs`

Tracks asynchronous deck exports.

| Column         | Type                        | Notes                                           |
| -------------- | --------------------------- | ----------------------------------------------- |
| `id`           | `uuid primary key`          | Export job identifier                           |
| `deck_id`      | `uuid references decks(id)` | Parent deck                                     |
| `user_id`      | `uuid references users(id)` | Requesting user                                 |
| `format`       | `text not null`             | `pdf`, `png_zip`, `print_pdf`, `json`           |
| `status`       | `text not null`             | `queued`, `running`, `succeeded`, `failed`      |
| `storage_path` | `text`                      | Export artifact path                            |
| `settings`     | `jsonb not null`            | Bleed, size, backs, watermark, metadata options |
| `created_at`   | `timestamptz not null`      | Default `now()`                                 |
| `completed_at` | `timestamptz`               | Set on terminal state                           |

## Integration Points

### Supabase

- Auth: email magic links, OAuth providers, session refresh, and user identity.
- Postgres: durable project data, generation records, billing plan mirror, and export history.
- Storage: generated images, approved card artwork, deck exports, and optional uploaded references.
- Row-level security: users can only read and mutate their own decks, cards, generations, Style Bibles, and exports.

### Convex

- Runs AI orchestration as resumable workflows.
- Owns provider retries, progress events, rate limiting, cancellation, and quality evaluation loops.
- Writes durable outputs back to Supabase and stores workflow-local metadata in Convex when useful for execution state.

### Vercel

- Hosts the React frontend and preview deployments.
- Manages environment variables for Supabase, Convex, Stripe, Resend, analytics, and AI providers.
- Runs lightweight serverless endpoints when webhooks or provider callbacks should not go directly to Convex.

### Stripe

- Checkout and customer portal for paid plans.
- Webhooks update `users.plan`, `users.stripe_customer_id`, and any entitlement metadata.
- Entitlements gate deck counts, monthly generation credits, export formats, and commercial-use features.

### Resend

- Sends transactional email for account events, generation completion, failed export jobs, payment issues, and share/export links.
- Templates should live as typed functions or React Email templates under `src/lib/resend` or a future server-only package.

### PostHog or Mixpanel

- Tracks funnel events: signup, deck created, Style Bible approved, first card generated, regeneration requested, export completed, upgrade started, upgrade completed.
- Product events should be centralized in `src/lib/analytics/events.ts` so event names and properties stay stable.
- Server-side workflow events from Convex should use the same event names where possible.

### File Storage

- Default: Supabase Storage buckets for generated images, approved images, uploads, and exports.
- Suggested buckets: `generated-images`, `approved-card-art`, `reference-uploads`, `deck-exports`.
- Store object paths in `generations.asset_url`, `cards.selected_generation_id`, and `export_jobs.storage_path`.
- Use signed URLs for private assets and public URLs only for deliberately shared exports.

## Core Frontend Routes

| Route                | Page             | Purpose                                               |
| -------------------- | ---------------- | ----------------------------------------------------- |
| `/login`             | `Login.tsx`      | Auth entry point                                      |
| `/`                  | `Dashboard.tsx`  | Deck list, usage, recent activity                     |
| `/pricing`           | `Pricing.tsx`    | Plan comparison and Stripe Checkout                   |
| `/decks/:deckId`     | `DeckEditor.tsx` | Deck brief, Style Bible, card grid, generation status |
| `/workspace/:deckId` | `Workspace.tsx`  | Focused card editing, regeneration, approval, export  |

## Environment Variables

```text
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_CONVEX_URL=
VITE_POSTHOG_KEY=
VITE_POSTHOG_HOST=

SUPABASE_SERVICE_ROLE_KEY=
CONVEX_DEPLOY_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
RESEND_API_KEY=
AI_TEXT_PROVIDER_API_KEY=
AI_IMAGE_PROVIDER_API_KEY=
```

## Operational Notes

- Use Supabase as the system of record for user-owned product data.
- Use Convex as the execution layer for long-running AI work, not as the primary product database.
- Keep prompt templates versioned in `src/prompts` and copy the effective prompt version into each `generations.input` payload.
- Store generated assets before quality evaluation so failed evaluations still have inspectable artifacts.
- Treat analytics as append-only product telemetry; do not use it as source-of-truth state.
- Keep Stripe webhook handling idempotent by recording processed event IDs in a future `billing_events` table if payment logic becomes complex.
