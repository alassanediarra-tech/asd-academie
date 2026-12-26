-- Migration 010
-- Protection de la table des profils (déjà active en production)
-- Sans effet si le RLS est déjà activé

alter table public.profiles
enable row level security;
