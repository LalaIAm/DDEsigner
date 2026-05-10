create extension if not exists "pgcrypto";

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  display_name text,
  plan text not null default 'free' check (plan in ('free', 'pro', 'studio', 'enterprise')),
  stripe_customer_id text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.decks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  title text not null,
  brief jsonb not null default '{}'::jsonb,
  status text not null default 'draft' check (
    status in ('draft', 'generating', 'review', 'exporting', 'complete', 'archived')
  ),
  active_style_bible_id uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.style_bibles (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references public.decks(id) on delete cascade,
  version integer not null check (version > 0),
  content jsonb not null default '{}'::jsonb,
  source_generation_id uuid,
  approved_at timestamptz,
  created_at timestamptz not null default now(),
  unique (deck_id, version)
);

create table public.cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references public.decks(id) on delete cascade,
  position integer not null check (position > 0),
  title text not null,
  concept jsonb not null default '{}'::jsonb,
  prompt jsonb,
  selected_generation_id uuid,
  status text not null default 'concept' check (
    status in ('concept', 'prompted', 'generating', 'needs_review', 'approved')
  ),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (deck_id, position)
);

create table public.generations (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references public.decks(id) on delete cascade,
  card_id uuid references public.cards(id) on delete cascade,
  workflow_id text,
  type text not null check (
    type in ('style_bible', 'concepts', 'prompt', 'image', 'quality_eval')
  ),
  provider text not null,
  input jsonb not null default '{}'::jsonb,
  output jsonb,
  asset_url text,
  quality_score numeric check (quality_score is null or (quality_score >= 0 and quality_score <= 1)),
  status text not null default 'queued' check (
    status in ('queued', 'running', 'succeeded', 'failed', 'cancelled')
  ),
  error jsonb,
  created_at timestamptz not null default now(),
  completed_at timestamptz
);

create table public.export_jobs (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references public.decks(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  format text not null check (format in ('pdf', 'png_zip', 'print_pdf', 'json')),
  status text not null default 'queued' check (status in ('queued', 'running', 'succeeded', 'failed')),
  storage_path text,
  settings jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  completed_at timestamptz
);

alter table public.decks
  add constraint decks_active_style_bible_id_fkey
  foreign key (active_style_bible_id) references public.style_bibles(id) on delete set null;

alter table public.style_bibles
  add constraint style_bibles_source_generation_id_fkey
  foreign key (source_generation_id) references public.generations(id) on delete set null;

alter table public.cards
  add constraint cards_selected_generation_id_fkey
  foreign key (selected_generation_id) references public.generations(id) on delete set null;

create index decks_user_id_idx on public.decks(user_id);
create index cards_deck_id_idx on public.cards(deck_id);
create index style_bibles_deck_id_idx on public.style_bibles(deck_id);
create index generations_deck_id_idx on public.generations(deck_id);
create index generations_card_id_idx on public.generations(card_id);
create index export_jobs_user_id_idx on public.export_jobs(user_id);
create index export_jobs_deck_id_idx on public.export_jobs(deck_id);

create trigger users_set_updated_at
before update on public.users
for each row execute function public.set_updated_at();

create trigger decks_set_updated_at
before update on public.decks
for each row execute function public.set_updated_at();

create trigger cards_set_updated_at
before update on public.cards
for each row execute function public.set_updated_at();

alter table public.users enable row level security;
alter table public.decks enable row level security;
alter table public.style_bibles enable row level security;
alter table public.cards enable row level security;
alter table public.generations enable row level security;
alter table public.export_jobs enable row level security;

create policy "Users can read own profile"
on public.users for select
to authenticated
using (id = auth.uid());

create policy "Users can insert own profile"
on public.users for insert
to authenticated
with check (id = auth.uid());

create policy "Users can update own profile"
on public.users for update
to authenticated
using (id = auth.uid())
with check (id = auth.uid());

create policy "Users can read own decks"
on public.decks for select
to authenticated
using (user_id = auth.uid());

create policy "Users can create own decks"
on public.decks for insert
to authenticated
with check (user_id = auth.uid());

create policy "Users can update own decks"
on public.decks for update
to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

create policy "Users can delete own decks"
on public.decks for delete
to authenticated
using (user_id = auth.uid());

create policy "Users can read style bibles for own decks"
on public.style_bibles for select
to authenticated
using (
  exists (
    select 1 from public.decks
    where decks.id = style_bibles.deck_id
      and decks.user_id = auth.uid()
  )
);

create policy "Users can create style bibles for own decks"
on public.style_bibles for insert
to authenticated
with check (
  exists (
    select 1 from public.decks
    where decks.id = style_bibles.deck_id
      and decks.user_id = auth.uid()
  )
);

create policy "Users can update style bibles for own decks"
on public.style_bibles for update
to authenticated
using (
  exists (
    select 1 from public.decks
    where decks.id = style_bibles.deck_id
      and decks.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.decks
    where decks.id = style_bibles.deck_id
      and decks.user_id = auth.uid()
  )
);

create policy "Users can read cards for own decks"
on public.cards for select
to authenticated
using (
  exists (
    select 1 from public.decks
    where decks.id = cards.deck_id
      and decks.user_id = auth.uid()
  )
);

create policy "Users can create cards for own decks"
on public.cards for insert
to authenticated
with check (
  exists (
    select 1 from public.decks
    where decks.id = cards.deck_id
      and decks.user_id = auth.uid()
  )
);

create policy "Users can update cards for own decks"
on public.cards for update
to authenticated
using (
  exists (
    select 1 from public.decks
    where decks.id = cards.deck_id
      and decks.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.decks
    where decks.id = cards.deck_id
      and decks.user_id = auth.uid()
  )
);

create policy "Users can read generations for own decks"
on public.generations for select
to authenticated
using (
  exists (
    select 1 from public.decks
    where decks.id = generations.deck_id
      and decks.user_id = auth.uid()
  )
);

create policy "Users can create generations for own decks"
on public.generations for insert
to authenticated
with check (
  exists (
    select 1 from public.decks
    where decks.id = generations.deck_id
      and decks.user_id = auth.uid()
  )
);

create policy "Users can update generations for own decks"
on public.generations for update
to authenticated
using (
  exists (
    select 1 from public.decks
    where decks.id = generations.deck_id
      and decks.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.decks
    where decks.id = generations.deck_id
      and decks.user_id = auth.uid()
  )
);

create policy "Users can read own export jobs"
on public.export_jobs for select
to authenticated
using (user_id = auth.uid());

create policy "Users can create own export jobs"
on public.export_jobs for insert
to authenticated
with check (user_id = auth.uid());

create policy "Users can update own export jobs"
on public.export_jobs for update
to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('generated-images', 'generated-images', false, 52428800, array['image/png', 'image/jpeg', 'image/webp']),
  ('approved-card-art', 'approved-card-art', false, 52428800, array['image/png', 'image/jpeg', 'image/webp']),
  ('reference-uploads', 'reference-uploads', false, 52428800, array['image/png', 'image/jpeg', 'image/webp', 'application/pdf']),
  ('deck-exports', 'deck-exports', false, 209715200, array['application/pdf', 'application/zip', 'application/json'])
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

create policy "Users can read own storage objects"
on storage.objects for select
to authenticated
using (
  bucket_id in ('generated-images', 'approved-card-art', 'reference-uploads', 'deck-exports')
  and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "Users can upload own storage objects"
on storage.objects for insert
to authenticated
with check (
  bucket_id in ('generated-images', 'approved-card-art', 'reference-uploads', 'deck-exports')
  and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "Users can update own storage objects"
on storage.objects for update
to authenticated
using (
  bucket_id in ('generated-images', 'approved-card-art', 'reference-uploads', 'deck-exports')
  and (storage.foldername(name))[1] = auth.uid()::text
)
with check (
  bucket_id in ('generated-images', 'approved-card-art', 'reference-uploads', 'deck-exports')
  and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "Users can delete own storage objects"
on storage.objects for delete
to authenticated
using (
  bucket_id in ('generated-images', 'approved-card-art', 'reference-uploads', 'deck-exports')
  and (storage.foldername(name))[1] = auth.uid()::text
);
