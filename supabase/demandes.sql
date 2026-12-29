-- Table des demandes reçues par le site Maison Clerc (contact, calculateur, test).
-- À exécuter dans Supabase > SQL Editor.
--
-- Le site n'écrit plus directement dans Supabase : il envoie chaque demande en POST JSON
-- à SITE.formEndpoint (src/lib/site.ts). Les clés du JSON portent les noms des colonnes
-- ci-dessous, plus « page ». Format détaillé : README, section « Formulaires ».
-- Pour utiliser cette table, l'endpoint (par ex. une Edge Function) insère le corps reçu
-- dans public.demandes avec sa propre clé.

create table if not exists public.demandes (
  id                  uuid primary key default gen_random_uuid(),
  created_at          timestamptz not null default now(),
  source              text not null check (source in ('calculateur', 'contact', 'diagnostic')),
  page                text,
  prenom              text check (char_length(prenom) <= 100),
  nom                 text check (char_length(nom) <= 150),
  entreprise          text check (char_length(entreprise) between 1 and 200),
  metier              text check (metier in ('Droit de la famille', 'Droit du travail', 'Droit immobilier et construction', 'Dommage corporel', 'Droit pénal', 'Droit des affaires et des sociétés', 'Autre')),
  email               text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 254),
  telephone           text check (char_length(telephone) <= 30),
  message             text check (char_length(message) <= 5000),
  preference_contact  text check (preference_contact in ('appel', 'email')),
  service             text check (char_length(service) <= 60), -- « Ce qui vous intéresse » (id du catalogue)
  origine             text check (origine in ('contact', 'calculateur', 'diagnostic')), -- formulaire d'origine
  details             jsonb, -- réponses du test
  consentement        boolean not null check (consentement = true),
  simulateur          jsonb,
  traite              boolean not null default false
);

comment on table public.demandes is 'Demandes du site. Conservation : 3 ans après le dernier contact (cf. politique de confidentialité).';

-- Sécurité : le site (rôle anon) peut uniquement INSÉRER.
-- Aucune lecture, modification ni suppression publique. Vous consultez les demandes
-- depuis le tableau de bord Supabase (rôle service, qui contourne RLS).
alter table public.demandes enable row level security;

revoke all on public.demandes from anon, authenticated;
grant insert on public.demandes to anon;

drop policy if exists "insertion anonyme" on public.demandes;
create policy "insertion anonyme"
  on public.demandes
  for insert
  to anon
  with check (consentement = true and traite = false);

-- Purge des données de plus de 3 ans (à planifier avec pg_cron, ou à lancer à la main) :
-- delete from public.demandes where created_at < now() - interval '3 years';

-- Mise à jour d'une table déjà créée avec une version précédente de ce fichier.
-- Non destructif : ajoute des colonnes et assouplit des contraintes, sans effacer de données
-- ni changer les règles d'accès (le droit d'insertion du rôle anon couvre les nouvelles colonnes).
alter table public.demandes add column if not exists service text check (char_length(service) <= 60);
alter table public.demandes add column if not exists origine text;
alter table public.demandes add column if not exists details jsonb;

-- Origines de formulaire et valeurs de domaine de pratique.
alter table public.demandes drop constraint if exists demandes_origine_check;
alter table public.demandes add constraint demandes_origine_check check (origine in ('contact', 'calculateur', 'diagnostic'));
alter table public.demandes drop constraint if exists demandes_source_check;
alter table public.demandes add constraint demandes_source_check check (source in ('calculateur', 'contact', 'diagnostic'));

-- Le test peut être rempli sans entreprise ni domaine de pratique.
alter table public.demandes alter column entreprise drop not null;
alter table public.demandes alter column metier drop not null;

-- Valeurs du champ « Domaine de pratique ».
alter table public.demandes drop constraint if exists demandes_metier_check;
alter table public.demandes add constraint demandes_metier_check check (metier in ('Droit de la famille', 'Droit du travail', 'Droit immobilier et construction', 'Dommage corporel', 'Droit pénal', 'Droit des affaires et des sociétés', 'Autre'));
