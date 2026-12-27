-- PROPOSITION UNIQUEMENT. Non appliquée. À confronter au schéma existant
-- et à valider en staging avant toute migration.
-- Les tables d'abonnements et leurs données restent intactes.
begin;

create table public.avatar_shop_catalog (
  code text primary key check (code in ('maya','alex','samir','aisha','daniel')),
  label text not null,
  amount_cents integer not null check (amount_cents > 0),
  currency text not null default 'eur' check (currency = 'eur'),
  stripe_price_id text unique,
  active boolean not null default false
);
insert into public.avatar_shop_catalog (code,label,amount_cents) values
  ('maya','Maya',300), ('alex','Alex',300), ('samir','Samir',300),
  ('aisha','Aicha',500), ('daniel','Daniel',500);

create table public.avatar_purchases (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id),
  avatar_code text not null references public.avatar_shop_catalog(code),
  amount_cents integer not null check (amount_cents > 0),
  currency text not null check (currency = 'eur'),
  status text not null default 'pending'
    check (status in ('pending','paid','failed','refunded')),
  stripe_checkout_session_id text unique,
  stripe_payment_intent_id text unique,
  receipt_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id,user_id,avatar_code)
);
-- Un achat détenu ou une tentative en attente interdit une autre commande.
create unique index avatar_purchase_once
  on public.avatar_purchases(user_id,avatar_code)
  where status in ('pending','paid');

create table public.avatar_entitlements (
  user_id uuid not null references auth.users(id),
  avatar_code text not null references public.avatar_shop_catalog(code),
  purchase_id uuid not null unique,
  granted_at timestamptz not null default now(),
  revoked_at timestamptz,
  primary key(user_id,avatar_code),
  foreign key(purchase_id,user_id,avatar_code)
    references public.avatar_purchases(id,user_id,avatar_code)
);
-- Événements vérifiés côté serveur, sans payload contenant des données inutiles.
create table public.stripe_avatar_events (
  event_id text primary key,
  event_type text not null,
  processed_at timestamptz not null default now()
);

alter table public.avatar_shop_catalog enable row level security;
alter table public.avatar_purchases enable row level security;
alter table public.avatar_entitlements enable row level security;
alter table public.stripe_avatar_events enable row level security;

revoke all on public.avatar_shop_catalog,public.avatar_purchases,
  public.avatar_entitlements,public.stripe_avatar_events from anon,authenticated;
grant select on public.avatar_shop_catalog to anon,authenticated;
grant select on public.avatar_purchases,public.avatar_entitlements to authenticated;

create policy catalog_read on public.avatar_shop_catalog
  for select to anon,authenticated using (true);
create policy own_purchases on public.avatar_purchases
  for select to authenticated using ((select auth.uid()) = user_id);
create policy own_avatar_rights on public.avatar_entitlements
  for select to authenticated using ((select auth.uid()) = user_id);
-- Aucune écriture client sur catalogue, commandes, droits ou événements.
-- Le serveur doit encore implémenter les transactions Checkout/webhook et leurs tests.
commit;
