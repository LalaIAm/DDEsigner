insert into auth.users (
  instance_id,
  id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  created_at,
  updated_at,
  raw_app_meta_data,
  raw_user_meta_data,
  is_super_admin,
  confirmation_token,
  email_change,
  email_change_token_new,
  recovery_token
)
values (
  '00000000-0000-0000-0000-000000000000',
  '11111111-1111-1111-1111-111111111111',
  'authenticated',
  'authenticated',
  'demo@deckdesigner.local',
  crypt('password123', gen_salt('bf')),
  now(),
  now(),
  now(),
  '{"provider":"email","providers":["email"]}'::jsonb,
  '{"display_name":"Demo Designer"}'::jsonb,
  false,
  '',
  '',
  '',
  ''
)
on conflict (id) do nothing;

insert into auth.identities (
  id,
  user_id,
  provider_id,
  identity_data,
  provider,
  last_sign_in_at,
  created_at,
  updated_at
)
values (
  '11111111-1111-1111-1111-111111111111',
  '11111111-1111-1111-1111-111111111111',
  'demo@deckdesigner.local',
  '{"sub":"11111111-1111-1111-1111-111111111111","email":"demo@deckdesigner.local"}'::jsonb,
  'email',
  now(),
  now(),
  now()
)
on conflict (provider, provider_id) do nothing;

insert into public.users (id, email, display_name, plan)
values (
  '11111111-1111-1111-1111-111111111111',
  'demo@deckdesigner.local',
  'Demo Designer',
  'pro'
)
on conflict (id) do update
set email = excluded.email,
    display_name = excluded.display_name,
    plan = excluded.plan;

insert into public.decks (id, user_id, title, brief, status)
values (
  '22222222-2222-2222-2222-222222222222',
  '11111111-1111-1111-1111-111111111111',
  'Celestial Botanica',
  '{
    "theme": "celestial botanical oracle deck",
    "audience": "modern mystics and journaling enthusiasts",
    "cardCount": 3,
    "tone": "calm, luminous, editorial"
  }'::jsonb,
  'review'
)
on conflict (id) do nothing;

insert into public.style_bibles (id, deck_id, version, content, approved_at)
values (
  '33333333-3333-3333-3333-333333333333',
  '22222222-2222-2222-2222-222222222222',
  1,
  '{
    "palette": ["deep indigo", "warm ivory", "botanical green", "soft gold"],
    "lighting": "moonlit rim light with soft paper texture",
    "composition": "central botanical specimen with celestial framing",
    "forbiddenMotifs": ["photorealistic hands", "busy typography", "neon gradients"]
  }'::jsonb,
  now()
)
on conflict (deck_id, version) do nothing;

update public.decks
set active_style_bible_id = '33333333-3333-3333-3333-333333333333'
where id = '22222222-2222-2222-2222-222222222222';

insert into public.cards (deck_id, position, title, concept, status)
values
  (
    '22222222-2222-2222-2222-222222222222',
    1,
    'Moonroot',
    '{"meaning":"grounded intuition","scene":"a luminous root system beneath a crescent moon"}'::jsonb,
    'concept'
  ),
  (
    '22222222-2222-2222-2222-222222222222',
    2,
    'Star Fern',
    '{"meaning":"quiet expansion","scene":"fern fronds unfurling into a star map"}'::jsonb,
    'concept'
  ),
  (
    '22222222-2222-2222-2222-222222222222',
    3,
    'Solar Bloom',
    '{"meaning":"visible confidence","scene":"a golden flower opening in an eclipse halo"}'::jsonb,
    'concept'
  )
on conflict (deck_id, position) do nothing;
