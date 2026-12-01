-- Racine D'or - produits publics, lecture seule pour anon/authenticated.
-- Écriture réservée au serveur avec clé secrète Supabase (jamais navigateur/Git).

create table if not exists public.products (
  id text primary key,
  name text not null,
  slug text not null unique,
  category text not null check (category in ('Farines', 'Enfant', 'Flocons')),
  short_description text not null,
  price_per_kg numeric(10, 2) not null check (price_per_kg >= 0),
  currency text not null default 'F' check (currency = 'F'),
  unit text not null default 'kg' check (unit = 'kg'),
  image_src text not null,
  image_alt text not null,
  badge text,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.products enable row level security;

-- Nettoyage idempotent si le SQL est relancé.
drop policy if exists "Public can read active products" on public.products;

create policy "Public can read active products"
  on public.products
  for select
  to anon, authenticated
  using (is_active = true);

-- Table grants + RLS : lecture publique uniquement, pas d'écriture anon/authenticated.
revoke all on table public.products from anon, authenticated;
grant select on table public.products to anon, authenticated;

insert into public.products (
  id,
  name,
  slug,
  category,
  short_description,
  price_per_kg,
  currency,
  unit,
  image_src,
  image_alt,
  badge,
  is_active,
  sort_order
)
values
  (
    'farine-cossette-igname',
    'Farine de cossette d''igname',
    'farine-cossette-igname',
    'Farines',
    'Farine naturelle transformée à partir d''igname, pour une alimentation saine et nutritive.',
    1500,
    'F',
    'kg',
    '/images/products/example-1.jpeg',
    'Farine de cossette d''igname Racine D''or',
    'Produit phares',
    true,
    1
  ),
  (
    'farine-pour-enfant',
    'Farine pour enfant',
    'farine-pour-enfant',
    'Enfant',
    'Recette douce adaptée aux premiers repas, sans additifs inutiles.',
    1300,
    'F',
    'kg',
    '/images/products/example-2.jpeg',
    'Farine pour enfant Racine D''or',
    'Enfants',
    true,
    2
  ),
  (
    'flocons-avoine',
    'Flocons d''avoine',
    'flocons-avoine',
    'Flocons',
    'Flocons croquants pour petits-déjeuners, collations et préparations nutritives.',
    1800,
    'F',
    'kg',
    '/images/products/example-3.jpeg',
    'Flocons d''avoine Racine D''or',
    'Naturel',
    true,
    3
  )
on conflict (id) do update set
  name = excluded.name,
  slug = excluded.slug,
  category = excluded.category,
  short_description = excluded.short_description,
  price_per_kg = excluded.price_per_kg,
  currency = excluded.currency,
  unit = excluded.unit,
  image_src = excluded.image_src,
  image_alt = excluded.image_alt,
  badge = excluded.badge,
  is_active = excluded.is_active,
  sort_order = excluded.sort_order,
  updated_at = now();
