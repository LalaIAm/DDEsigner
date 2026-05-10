# Deck Designer Delivery Roadmap

## Roadmap Principles

Deck Designer should reach market with the smallest workflow that proves users can create a coherent card deck from an idea. Each phase should preserve that end-to-end loop while increasing quality, control, speed, and commercial readiness.

Prioritization order:

1. End-to-end deck creation before advanced controls.
2. Reliable generation state before visual polish.
3. User-owned workspace data before collaboration.
4. Paid conversion signals before enterprise features.
5. Performance and quality gates before marketplace scale.

## Phase 1: MVP, 4-6 Weeks

### Goal

Ship the core AI pipeline: user onboarding, Style Bible generation, basic card concept creation, simple image generation, deck workspace, and export. The MVP should prove that a user can sign up, create a deck brief, generate a consistent starter deck, review cards, export the result, and understand whether the product is worth paying for.

### Must-Have Scope

- Supabase email auth and profile creation.
- Stripe subscription setup with free and paid plan entitlements.
- Basic analytics for activation, generation, export, and checkout events.
- Deck creation flow with brief fields: title, theme, audience, tone, card count, and optional style notes.
- Style Bible generation from the deck brief.
- Basic card concept generation from the Style Bible.
- Simple image generation for each card.
- Deck workspace with card grid, card detail view, generation status, and selected image.
- Export to JSON and basic PDF.
- Supabase Storage for generated images and exports.
- Convex workflow orchestration for the core generation pipeline.

### Out of Scope

- Collaborative editing.
- Prompt-level user controls.
- Marketplace features.
- Custom model training.
- Enterprise admin controls.
- Sophisticated quality scoring beyond basic validation.

### Milestones

#### Week 1: Product Shell and Auth

- Implement landing-to-app flow with authenticated dashboard.
- Connect Supabase auth and create `users` records.
- Add protected app layout and session-aware navigation.
- Add analytics initialization and core event naming.
- Build basic dashboard empty state and deck list query.

Exit criteria:

- A new user can sign up, sign in, sign out, and see their dashboard.
- `user_signed_in` and dashboard view events are captured.
- User data is protected by RLS.

#### Week 2: Deck Brief and Style Bible

- Build deck creation form.
- Persist `decks` rows with brief JSON.
- Add Convex workflow start action for Style Bible generation.
- Save Style Bible output in `style_bibles`.
- Display Style Bible content in the workspace.

Exit criteria:

- A user can create a deck brief and generate a Style Bible.
- Failed Style Bible runs leave inspectable `generations` records.
- Users only see their own decks and Style Bibles.

#### Week 3: Card Concepts and Image Generation

- Generate card concepts from the approved or active Style Bible.
- Insert `cards` rows with position, title, concept, and status.
- Engineer a basic image prompt per card.
- Generate one image per card.
- Store images in Supabase Storage under user-scoped paths.

Exit criteria:

- A deck can move from brief to Style Bible to card concepts to images.
- Each card has visible generation state.
- Image assets are private and accessible to the owning user.

#### Week 4: Workspace and Export

- Build card grid and card detail workspace.
- Add export job creation for JSON and basic PDF.
- Store export artifacts in `deck-exports`.
- Add basic loading, empty, failed, and complete states.
- Add Stripe Checkout and customer portal wiring.

Exit criteria:

- A user can review a generated deck and export it.
- Paid plan gating works for at least one entitlement, such as export format or generation count.
- Checkout start and subscription update events are tracked.

#### Weeks 5-6: Hardening and Launch Readiness

- Improve retry handling for failed generation steps.
- Add usage counters and simple plan limits.
- Add smoke tests for auth, deck creation, and export.
- Tune prompts for consistent Style Bible and card concept output.
- Review RLS policies and storage access paths.
- Add operational logs for Convex workflow failures.

Exit criteria:

- Internal users can complete the full workflow without manual database fixes.
- Known failures produce clear UI states and recoverable workflow records.
- MVP is ready for a small private beta.

### MVP Success Metrics

| Metric                      | Target                                                               |
| --------------------------- | -------------------------------------------------------------------- |
| New-user activation rate    | 35% of signed-up users create a deck brief within 24 hours           |
| Style Bible completion rate | 80% of started Style Bible workflows complete successfully           |
| Deck completion rate        | 25% of activated users generate at least 5 cards in one deck         |
| Export rate                 | 15% of activated users export a deck                                 |
| Generation quality score    | 70% of generated cards pass basic prompt/style validation            |
| Subscription conversion     | 3-5% of activated users start checkout, 1-2% convert to paid         |
| Core workflow latency       | First Style Bible under 60 seconds; first card image under 2 minutes |

### MVP Technical Debt Budget

- Accept simple prompt templates, but version every prompt used in `generations.input`.
- Accept one image model, but isolate provider calls behind Convex actions.
- Accept simple PDF export, but keep export jobs asynchronous.
- Avoid building collaboration data structures until Version 1.
- Track debt in issue labels: `debt:prompting`, `debt:workflow`, `debt:storage`, `debt:billing`.

## Phase 2: Version 1, Additional 4-6 Weeks

### Goal

Turn the MVP into a controllable creative workspace. Users should be able to refine prompts, regenerate weak cards, modify the Style Bible, see quality feedback, collaborate with teammates, receive notifications, and export in production-friendly formats.

### Must-Have Scope

- Regeneration controls for individual cards and selected pipeline stages.
- Prompt refinement interface with editable prompt fields.
- Style Bible modification and version history.
- Quality evaluation feedback with scores, issue categories, and retry suggestions.
- Enhanced workspace features: card statuses, version comparison, notes, and deck-level progress.
- Team collaboration with shared deck access and role-based permissions.
- Improved export formats: print-ready PDF, PNG ZIP, and metadata JSON.
- Resend notification system for generation completion, failed exports, and collaboration invites.
- Expanded analytics funnels for regeneration, approval, collaboration, and export quality.

### Feature Prioritization

Priority 0:

- Regenerate one card.
- Edit prompt and rerun image generation.
- Display quality evaluation feedback.
- Export print-ready PDF and PNG ZIP.

Priority 1:

- Style Bible versioning and rollback.
- Workspace notes and card approval states.
- Team invite flow and shared deck access.
- Email notifications for long-running workflows.

Priority 2:

- Side-by-side image comparison.
- Bulk approve and bulk regenerate.
- Export presets.
- Collaboration activity feed.

### Milestones

#### Weeks 1-2: Regeneration and Prompt Control

- Add generation version history per card.
- Add prompt editor with positive prompt, negative prompt, aspect ratio, and style anchors.
- Add regenerate action for selected cards.
- Preserve previous generations and selected generation state.
- Add prompt refinement analytics.

Exit criteria:

- Users can regenerate a single card without recreating the whole deck.
- Previous image generations remain accessible.
- Prompt changes are captured in `generations.input`.

#### Weeks 2-3: Quality Evaluation Feedback

- Add quality evaluation workflow stage.
- Score prompt adherence, Style Bible consistency, artifact severity, and export readiness.
- Display quality feedback on each card.
- Recommend retry, prompt edit, or manual approval.
- Add quality thresholds for workspace status.

Exit criteria:

- Every generated image has a quality score or explicit evaluation failure.
- Users understand why a generation is marked weak.
- Regeneration decisions can be measured.

#### Weeks 3-4: Enhanced Workspace

- Add deck progress summary.
- Add card approval states and workspace filters.
- Add card notes and editable concept fields.
- Add Style Bible version history, modification, and rollback.
- Add activity timestamps for major workspace actions.

Exit criteria:

- Users can move a deck from generated to reviewed to export-ready.
- Users can revise the creative direction without losing old Style Bible versions.
- Workspace state is understandable without reading generation logs.

#### Weeks 4-5: Collaboration and Notifications

- Add teams or workspaces table set: organizations, memberships, deck shares, invites.
- Add owner, editor, and viewer roles.
- Add Resend emails for invites, completed generation runs, failed exports, and plan issues.
- Add collaboration analytics.
- Add RLS policies for shared deck access.

Exit criteria:

- A deck owner can invite a collaborator.
- Collaborators can view or edit according to role.
- Notifications are sent for the first set of workflow events.

#### Weeks 5-6: Export and Production Hardening

- Add print-ready PDF export with bleed and size settings.
- Add PNG ZIP export.
- Add export presets.
- Add export job retry and failure display.
- Optimize workspace queries and storage URL generation.

Exit criteria:

- Users can export usable production assets.
- Export failures are recoverable.
- Workspace remains responsive for decks with at least 80 cards.

### Version 1 Success Metrics

| Metric                   | Target                                                           |
| ------------------------ | ---------------------------------------------------------------- |
| New-user activation rate | 45% of signed-up users create a deck brief within 24 hours       |
| Deck completion rate     | 40% of activated users approve or export a deck                  |
| Regeneration engagement  | 50% of deck creators regenerate at least one card                |
| Quality improvement      | Average approved-card score improves by 15% after regeneration   |
| Export rate              | 25% of activated users export a deck                             |
| Collaboration adoption   | 10% of active decks include at least one collaborator            |
| Notification usefulness  | 20% email click-through on generation-complete notifications     |
| Subscription conversion  | 5-8% of activated users start checkout, 2-4% convert to paid     |
| Workspace performance    | Workspace loads under 2.5 seconds for 80-card decks on broadband |

### Version 1 Technical Debt and Performance Milestones

- Add workflow idempotency checks for all Convex-to-Supabase writes.
- Add integration tests for RLS policies covering owner and collaborator access.
- Add job-level tracing for generation and export workflows.
- Add query indexes for team access and workspace loading.
- Add storage lifecycle review for unused generations.
- Introduce a prompt regression set with known deck briefs and expected output qualities.
- Review bundle size after adding collaboration and export features.

## Phase 3: Version 2, 6-8 Weeks

### Goal

Expand Deck Designer from a single-user generation workspace into a scalable AI design platform. Version 2 should support advanced orchestration, multi-model generation, batch optimization, custom style systems, marketplace distribution, and enterprise controls.

### Must-Have Scope

- Multi-model support for text generation, image generation, and quality evaluation.
- Batch processing optimization for large decks and multi-variant runs.
- Custom style training or persistent style adapters.
- Marketplace for templates, Style Bibles, deck formats, and creator assets.
- Enterprise features: organization admin, billing controls, audit logs, SSO-ready architecture, advanced permissions, and usage reporting.
- Provider routing based on cost, latency, quality, and entitlement.

### Feature Prioritization

Priority 0:

- Multi-model provider abstraction.
- Batch generation queue and concurrency controls.
- Enterprise organization model and audit logs.
- Usage reporting and cost controls.

Priority 1:

- Marketplace foundation.
- Custom style training workflow.
- Template publishing and installation.
- Advanced export automation.

Priority 2:

- Public creator profiles.
- Revenue share accounting.
- SSO implementation.
- White-label export presets.

### Milestones

#### Weeks 1-2: Multi-Model Orchestration

- Add provider registry for text, image, evaluation, and embedding models.
- Add model selection rules by plan, feature, quality, and cost.
- Add fallback routing for provider failures.
- Normalize provider inputs and outputs.
- Add provider-level cost and latency tracking.

Exit criteria:

- The same card can be generated through at least two image providers.
- Provider failures can route to a configured fallback.
- Cost and latency are recorded per generation.

#### Weeks 2-3: Batch Processing Optimization

- Add batch workflow planning for large decks.
- Add concurrency controls and rate-limit handling.
- Add resumable batches and partial-completion UI.
- Add bulk rerun by quality threshold.
- Optimize storage writes and signed URL generation.

Exit criteria:

- A 100-card deck can generate in batches without locking the workspace.
- Failed batch items can be retried without rerunning successful items.
- Users can see batch progress and projected completion.

#### Weeks 3-5: Custom Style Training

- Add reference upload workflow.
- Add style dataset records and approval states.
- Add custom style creation workflow.
- Add custom style selection in deck brief and prompt engineering.
- Add quality evaluation checks against custom style references.

Exit criteria:

- Users can create or upload a reusable custom style.
- Generated cards can use that style in a new deck.
- The product can track style usage, failures, and quality.

#### Weeks 4-6: Marketplace Foundation

- Add marketplace entities: listings, creators, purchases, installs, reviews.
- Support publishing Style Bibles and deck templates.
- Add install flow into a new deck brief.
- Add moderation status and reporting hooks.
- Add Stripe product/payment model for marketplace purchases or revenue share.

Exit criteria:

- A creator can publish a private or reviewable listing.
- A user can install a template into a new deck.
- Marketplace events and purchases are tracked.

#### Weeks 6-8: Enterprise Controls

- Add organization admin dashboard.
- Add role and permission expansion for admins, billing managers, editors, viewers, and auditors.
- Add audit log table and event capture.
- Add usage reports by user, deck, model, and cost.
- Prepare SSO integration boundaries even if SSO is not fully launched.

Exit criteria:

- Enterprise admins can manage members, roles, and billing visibility.
- Sensitive actions are recorded in audit logs.
- Usage and cost can be reviewed at the organization level.

### Version 2 Success Metrics

| Metric                    | Target                                                             |
| ------------------------- | ------------------------------------------------------------------ |
| New-user activation rate  | 55% of signed-up users create a deck brief within 24 hours         |
| Deck completion rate      | 50% of activated users approve or export a deck                    |
| Generation quality score  | 85% of approved cards exceed the recommended quality threshold     |
| Batch reliability         | 95% of batch items complete without manual support intervention    |
| Provider fallback success | 90% of provider failures recover through fallback routing          |
| Custom style adoption     | 20% of paid users create or install a custom style                 |
| Marketplace adoption      | 15% of new decks start from a marketplace template                 |
| Subscription conversion   | 8-12% of activated users start checkout, 4-6% convert to paid      |
| Enterprise pipeline       | 5 qualified enterprise workspace trials or pilots                  |
| Cost efficiency           | 20% lower average generation cost per approved card than Version 1 |

### Version 2 Technical Debt and Performance Milestones

- Split provider integrations into isolated modules with contract tests.
- Add workflow load tests for 100-card and 500-card generation scenarios.
- Add database query budgets for workspace, marketplace, and admin dashboards.
- Add storage retention policies for unselected generations and expired exports.
- Add cost guardrails per organization and per workflow.
- Add analytics data quality checks for critical funnel events.
- Add security review for marketplace publishing, file uploads, and enterprise permissions.

## Cross-Phase Dependency Map

```mermaid
flowchart TD
  Auth["Supabase Auth"] --> Decks["Deck Briefs and Workspace"]
  Billing["Stripe Billing"] --> Entitlements["Plan Entitlements"]
  Analytics["Analytics Events"] --> Metrics["Success Metrics"]
  Decks --> StyleBible["Style Bible Generation"]
  StyleBible --> Concepts["Card Concepts"]
  Concepts --> Prompts["Prompt Engineering"]
  Prompts --> Images["Image Generation"]
  Images --> Quality["Quality Evaluation"]
  Images --> Exports["Exports"]
  Quality --> Regeneration["Regeneration Controls"]
  Workspace["Workspace State"] --> Collaboration["Team Collaboration"]
  Regeneration --> Batch["Batch Optimization"]
  Quality --> MultiModel["Multi-Model Routing"]
  StyleBible --> Marketplace["Marketplace Templates"]
  Collaboration --> Enterprise["Enterprise Controls"]
```

## Release Gates

### MVP Release Gate

- Full single-user workflow works from signup to export.
- RLS and storage policies pass manual access checks.
- At least one payment plan can be purchased and reflected in app entitlements.
- Core analytics events are visible in PostHog or Mixpanel.
- Internal beta users can recover from common generation failures.

### Version 1 Release Gate

- Users can regenerate cards and compare versions.
- Quality feedback is visible and actionable.
- Collaborator roles are enforced by RLS and UI permissions.
- Print-ready export is usable for at least one target card format.
- Notification system handles success and failure cases.

### Version 2 Release Gate

- Multi-model routing is measured, configurable, and recoverable.
- Batch workflows can resume after partial failure.
- Marketplace publishing has moderation and payment controls.
- Enterprise admin actions are audited.
- Usage and cost reporting are accurate enough for customer-facing review.

## Metrics Instrumentation Checklist

- Capture `user_signed_in`, `deck_created`, `style_bible_generated`, `style_bible_approved`, `card_concepts_created`, `image_generation_started`, `image_generation_completed`, `quality_evaluation_completed`, `export_job_created`, `export_job_completed`, `checkout_started`, and `subscription_updated`.
- Add phase-specific events for regeneration, prompt edit, Style Bible rollback, collaborator invite, marketplace install, provider fallback, and batch completion.
- Include stable properties: `user_id`, `deck_id`, `plan`, `workflow_id`, `generation_type`, `provider`, `quality_score`, `duration_ms`, `cost_estimate`, and `export_format` where applicable.
- Do not rely on analytics as source-of-truth state; source-of-truth state stays in Supabase and workflow state stays in Convex.
