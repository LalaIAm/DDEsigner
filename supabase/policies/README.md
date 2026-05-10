# Supabase Policies

The authoritative RLS and storage policies are defined in `supabase/migrations/20260509183648_initial_schema.sql` so local resets and remote deploys apply the same rules.

Policy model:

- App tables are private by default through RLS.
- Users can only read and mutate rows they own.
- Deck-owned records (`cards`, `style_bibles`, `generations`) authorize through their parent `decks.user_id`.
- Storage objects must be stored under a first path segment matching `auth.uid()`, for example `generated-images/<user-id>/<deck-id>/<card-id>.png`.
