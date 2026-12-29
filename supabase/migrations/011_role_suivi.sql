-- Migration 011
-- Rôle « suivi » : consulter les candidatures et changer leur statut,
-- sans pouvoir les supprimer ni modifier les coordonnées des candidats.

begin;

alter table public.profiles
  drop constraint profiles_role_check;

alter table public.profiles
  add constraint profiles_role_check
  check (role in ('admin', 'suivi', 'student', 'formateur', 'partenaire'));

create or replace function public.peut_suivre_inscriptions()
returns boolean
language sql
stable
security definer
set search_path to ''
as $function$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role in ('admin', 'suivi')
      and is_active = true
  );
$function$;

drop policy "Admins can view registrations" on public.inscriptions;
create policy "Staff can view registrations"
on public.inscriptions
for select
to authenticated
using (public.peut_suivre_inscriptions());

drop policy "Admins can update registrations" on public.inscriptions;
create policy "Staff can update registrations"
on public.inscriptions
for update
to authenticated
using (public.peut_suivre_inscriptions())
with check (public.peut_suivre_inscriptions());

-- Seule la colonne statut est modifiable depuis le site, pour tout le monde.
revoke update on public.inscriptions from anon, authenticated;
grant update (statut) on public.inscriptions to authenticated;

-- La suppression reste réservée aux administrateurs (migration 004).

commit;
