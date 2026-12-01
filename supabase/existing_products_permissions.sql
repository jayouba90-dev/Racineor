-- À lancer manuellement dans Supabase SQL Editor sur ta table EXISTANTE public.products.
-- Ne crée pas la table, ne supprime rien, ne touche pas aux colonnes existantes.

grant select on public.products to anon;
grant select on public.products to authenticated;

alter table public.products enable row level security;

drop policy if exists "Public can read active products" on public.products;

create policy "Public can read active products"
on public.products
for select
to anon, authenticated
using (true);
