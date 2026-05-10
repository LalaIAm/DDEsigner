# Deck Designer AI Coding Session Context

Paste this context into AI coding sessions when working on Deck Designer. Treat it as the project baseline unless the current task gives a more specific instruction.

## Project Overview

Deck Designer is a web application for creating cohesive AI-assisted card decks. Users describe a deck idea, generate a reusable Style Bible, create card concepts from that Style Bible, generate card artwork, evaluate quality, refine results, manage the deck workspace, and export finished assets.

The product is not a generic image generator. Its core value is consistency across a deck: every card should feel like part of the same creative system.

## Target Audience

Primary users:

- Independent creators building oracle, tarot-inspired, affirmation, educational, tabletop, or branded card decks.
- Designers and creative entrepreneurs who need a structured AI workflow instead of one-off prompting.
- Small studios creating deck concepts for clients.

Secondary users:

- Teams collaborating on deck art direction and production assets.
- Marketplace creators publishing reusable styles, prompts, and deck templates.
- Enterprise teams that need controlled brand systems, permissions, usage reporting, and auditable generation history.

Assume the development team is currently a single developer with intermediate experience. Prefer clear, maintainable implementation over clever abstractions. Add comments only where they clarify non-obvious workflow, data, or security decisions.

## Core Features

### User Onboarding

- Supabase authentication for signup, login, logout, and session handling.
- User profile row in `users`.
- Plan and entitlement state mirrored from Stripe.
- Analytics events for signup, login, deck creation, generation, export, and checkout.

### Deck Creation

- Users create a deck brief with title, theme, audience, tone, card count, and style direction.
- Deck briefs are stored in `decks.brief` as structured JSON.
- The deck moves through states such as `draft`, `generating`, `review`, `exporting`, `complete`, and `archived`.

### Style Bible Generation

- The Style Bible is the creative source of truth for a deck.
- It defines visual direction, palette, lighting, composition, typography guidance, symbolism, forbidden motifs, and consistency checks.
- Later card concepts and prompts must reference the active Style Bible.
- Store Style Bible versions in `style_bibles`.

### Card Concept Creation

- AI expands the deck brief and Style Bible into individual card concepts.
- Each card concept should include title, meaning, scene idea, visual elements, symbolic references, and constraints.
- Store cards in `cards` with position, title, concept JSON, prompt JSON, selected generation, and status.

### Prompt Engineering

- Prompts are generated from card concepts and the Style Bible.
- Store the effective prompt, negative prompt, aspect ratio, model settings, seed strategy, and prompt template version.
- Prompt templates live in `src/prompts`.

### Image Generation

- Convex orchestrates image generation.
- Supabase Storage stores generated images under user-scoped paths.
- Store generation metadata in `generations`.
- Keep previous generations so users can compare and select outputs.

### Quality Evaluation

- Evaluate generated images for prompt adherence, Style Bible consistency, composition quality, artifact severity, text safety, and export readiness.
- Use iterative quality loops: generate, evaluate, recommend refinements, regenerate, approve.
- Store quality scores and evaluation output in `generations`.

### Workspace Management

- The workspace is where users review cards, inspect concepts, compare generations, edit prompts, regenerate, approve images, and export decks.
- Realtime updates should reflect long-running workflow progress.
- Workspace state must remain recoverable after workflow failure.

### Export

- MVP exports: JSON and basic PDF.
- Version 1 exports: print-ready PDF, PNG ZIP, and metadata JSON.
- Export jobs are asynchronous and tracked in `export_jobs`.
- Export artifacts are stored in the `deck-exports` bucket.

## Tech Stack

Frontend:

- React with Next.js 14 App Router.
- TypeScript strict mode.
- Tailwind CSS for styling.
- shadcn/ui for component primitives.
- Functional components and hooks.

Backend and data:

- Supabase Postgres for durable product data.
- Supabase Auth for identity and sessions.
- Supabase Storage for generated images, approved art, uploads, and export artifacts.
- Supabase Row Level Security on all user-owned tables.

AI orchestration:

- Convex for long-running AI workflow orchestration.
- Convex tracks workflow execution state and coordinates provider calls.
- Supabase remains the system of record for product data.

Deployment and services:

- Vercel for hosting, previews, and environment variables.
- Stripe for subscriptions, checkout, customer portal, and entitlement updates.
- Resend for transactional notifications.
- PostHog and/or Mixpanel for product analytics.

Current key packages:

- `next`
- `react`
- `@supabase/supabase-js`
- `@supabase/ssr`
- `convex`
- `stripe`
- `resend`
- `posthog-js`
- `mixpanel-browser`
- `zod`
- `tailwindcss`
- `shadcn`
- `lucide-react`

## Design System

Visual direction:

- Dark-mode cinematic UI.
- Elegant, editorial, and production-focused.
- The interface should feel like a serious creative workspace, not a generic SaaS dashboard.
- Avoid playful, overly rounded, or overly bright UI unless a specific component state requires emphasis.

Canonical brand tokens:

- Primary: `#4B3F72`
- Background: `#121113`
- Foreground: `#F3F0EA`
- Supporting palette may use `#6D597A` and `#D4A373` when needed.
- Headings: Cormorant Garamond.
- Body text: Inter.

Styling conventions:

- Use Tailwind semantic tokens and shadcn/ui components.
- Prefer restrained surfaces, clear hierarchy, and accessible contrast.
- Do not introduce a new color palette without explicit direction.
- Keep workspace layouts dense enough for repeated creative review.
- Use lucide icons where icons are needed.

## Key Architectural Decisions

### Style Bible-Driven Consistency

All downstream AI work should reference the active Style Bible. The Style Bible is not decorative copy; it is the control layer for consistent generation.

Implementation implications:

- Store Style Bible versions.
- Record which Style Bible version was used for each generation.
- Allow future rollback or comparison.
- Use Style Bible checks in quality evaluation.

### AI Crew Orchestration

Model the AI pipeline as coordinated specialist steps rather than one monolithic prompt:

1. Intake and brief normalization.
2. Style Bible generation.
3. Card concept creation.
4. Prompt engineering.
5. Image generation.
6. Quality evaluation.
7. Export preparation.

Each step should produce inspectable, persisted output. Failed steps should leave enough state for debugging and retry.

### Realtime Workspace Updates

The frontend should show workflow progress while Convex jobs run. Avoid blocking UI on long-running generation work.

Preferred pattern:

- User action starts a Convex workflow.
- Convex writes progress and outputs.
- Supabase stores durable deck/card/generation records.
- Frontend subscribes or refetches to show current workspace state.

### Iterative Quality Loops

Generation is expected to be iterative. Design data and UI around versions, retries, and quality feedback.

The loop is:

1. Generate.
2. Evaluate.
3. Explain quality issues.
4. Refine prompt or Style Bible.
5. Regenerate.
6. Approve selected result.

## Repository Structure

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
  actions/             Provider calls and workflow actions

supabase/
  config.toml          Local Supabase CLI configuration
  migrations/          Database schema, RLS policies, storage buckets
  policies/            Policy notes
  seed.sql             Development seed data

shared/
  constants/           Framework-neutral constants
  types/               Shared types for frontend and workflows

docs/
  architecture.md      Architecture and data flow
  roadmap.md           Delivery roadmap
  ai-session-context.md Paste-ready context for coding sessions
```

## Coding Conventions

General:

- Use TypeScript strict mode.
- Prefer named exports.
- Use functional React components with hooks.
- Keep files focused and small.
- Use `zod` for runtime validation at integration boundaries.
- Avoid broad abstractions until duplication or complexity is real.

React and Next.js:

- Prefer App Router patterns under `src/app`.
- Use Server Components by default.
- Add `"use client"` only for components that need hooks, browser APIs, event handlers, or client SDKs.
- Do not initialize server SDKs at module scope when env vars may be unavailable during build; use lazy getter functions.
- Use `next/image` for image rendering when optimization is needed.

shadcn/ui and Tailwind:

- Use shadcn/ui primitives before custom markup.
- Use semantic Tailwind tokens, not ad hoc raw color utilities.
- Use `cn()` from `src/lib/utils.ts` for conditional classes.
- Use `gap-*` for spacing instead of `space-x-*` or `space-y-*`.
- Use accessible component patterns: labels for inputs, dialog titles, keyboard-friendly controls.

Supabase:

- Never expose service role keys in client code.
- Keep RLS enabled on user-owned tables.
- Authorization should use `auth.uid()` and parent ownership checks.
- Store private assets under paths beginning with the user ID.
- Use migrations for schema changes.

Convex:

- Use Convex for workflow orchestration, retries, progress state, and AI provider calls.
- Do not use Convex as the primary product database unless explicitly deciding to change architecture.
- Persist user-owned outputs back to Supabase.

## Database Schema Overview

Core tables:

- `users`: application profile, email, display name, plan, Stripe customer ID.
- `decks`: deck project, owner, title, brief JSON, status, active Style Bible.
- `style_bibles`: versioned creative systems for a deck.
- `cards`: card concepts, prompt data, selected generation, card status.
- `generations`: AI run metadata, inputs, outputs, provider, asset URL, quality score, status, errors.
- `export_jobs`: async export requests, format, status, settings, storage path.

Storage buckets:

- `generated-images`
- `approved-card-art`
- `reference-uploads`
- `deck-exports`

Security model:

- Every public app table uses RLS.
- Users can only read and mutate their own profile, decks, and deck-owned records.
- Deck-owned records authorize through `decks.user_id`.
- Storage objects must be scoped by user ID in the path.

## API and Integration Patterns

Use typed service clients:

- Browser Supabase client in `src/lib/supabase/client.ts`.
- Server Supabase admin client in `src/lib/supabase/admin.ts`.
- Convex client in `src/lib/convex/client.ts`.
- Stripe server client in `src/lib/stripe/server.ts`.
- Resend server client in `src/lib/resend/server.ts`.
- Analytics helpers in `src/lib/analytics`.

Environment variables:

- Public browser vars must use `NEXT_PUBLIC_`.
- Server-only secrets must not be referenced from client modules.
- `.env.local.example` documents expected keys.

Preferred mutation pattern:

1. Validate input with TypeScript and `zod`.
2. Check auth/session.
3. Write source-of-truth records to Supabase.
4. Start or update Convex workflow if AI work is needed.
5. Return an ID or status object to the UI.
6. Let the workspace observe/refetch workflow progress.

Preferred analytics pattern:

- Centralize event names in `src/lib/analytics/events.ts`.
- Track stable funnel events only.
- Include `user_id`, `deck_id`, `workflow_id`, `generation_type`, `provider`, `quality_score`, `duration_ms`, and `export_format` where relevant.
- Do not use analytics as source-of-truth state.

## AI Workflow Structure

The core pipeline is:

```text
user input
  -> Style Bible generation
  -> card concept creation
  -> prompt engineering
  -> image generation
  -> quality evaluation
  -> workspace management
  -> export
```

Workflow implementation guidance:

- Keep each stage independently retryable.
- Persist inputs and outputs for every generation.
- Store provider, model, template version, and cost/latency metadata when available.
- Avoid silent failures; write clear failed states to `generations.error`.
- Support future multi-model routing by isolating provider-specific code.

## Product Phase Assumptions

MVP:

- Single-user deck creation.
- Basic Style Bible generation.
- Basic card concepts.
- One image per card.
- Simple workspace.
- JSON and basic PDF export.
- Supabase auth, Stripe setup, and basic analytics.

Version 1:

- Regeneration controls.
- Prompt refinement.
- Style Bible modification.
- Quality evaluation feedback.
- Team collaboration.
- Improved export formats.
- Resend notifications.

Version 2:

- Multi-model support.
- Batch processing optimization.
- Custom style training.
- Marketplace integration.
- Enterprise organization, permissions, audit, and reporting features.

## Development Team Context

Assume one developer is building and maintaining this project right now.

Optimize for:

- Straightforward file organization.
- Clear naming.
- Reproducible local setup.
- Explicit error states.
- Incremental delivery.
- Documentation that explains why decisions were made.

Avoid:

- Framework churn.
- Heavy custom infrastructure.
- Premature microservices.
- Overly generic abstractions.
- Large files that mix UI, workflow orchestration, and persistence.

When making changes, preserve the existing architecture unless the task explicitly asks to change it.
