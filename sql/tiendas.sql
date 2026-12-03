-- MAS Web · páginas con panel de autogestión (Mal Parida y las que vengan).
-- Supabase GLOBAL de MAS (mpfrcnrdlyjmrlxpttrb). Correr UNA vez en SQL Editor.
-- Cada página = una fila en tienda_sitios (id = 'malparida', ...).
-- Quién puede editar = tienda_admins (mail del usuario de Supabase Auth).
-- Diseño (colores, letras, estructura) NO está en la base: vive en el código y lo cambia solo MAS.

create table if not exists public.tienda_sitios (
  id          text primary key,
  nombre      text not null,
  contenido   jsonb not null default '{}'::jsonb,
  actualizado timestamptz not null default now(),
  actualizo   text
);

create table if not exists public.tienda_admins (
  tienda_id text not null references public.tienda_sitios(id) on delete cascade,
  email     text not null,
  primary key (tienda_id, email)
);

-- Historial para "volver a una versión anterior" (se guardan las últimas 30 por página)
create table if not exists public.tienda_versiones (
  id         bigserial primary key,
  tienda_id  text not null references public.tienda_sitios(id) on delete cascade,
  contenido  jsonb not null,
  guardado   timestamptz not null default now(),
  guardo     text
);
create index if not exists tienda_versiones_tienda on public.tienda_versiones (tienda_id, guardado desc);

create or replace function public.tienda_es_admin(t text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from tienda_admins a
                 where a.tienda_id = t and lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;

create or replace function public.tienda_antes_de_guardar() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if old.contenido is distinct from new.contenido then
    insert into tienda_versiones (tienda_id, contenido, guardado, guardo)
      values (old.id, old.contenido, old.actualizado, old.actualizo);
    delete from tienda_versiones where tienda_id = old.id and id not in
      (select id from tienda_versiones where tienda_id = old.id order by guardado desc limit 30);
  end if;
  new.actualizado := now();
  new.actualizo := coalesce(auth.jwt() ->> 'email', new.actualizo);
  new.id := old.id;        -- no se puede cambiar el id
  new.nombre := old.nombre;
  return new;
end $$;
drop trigger if exists tienda_guardar on public.tienda_sitios;
create trigger tienda_guardar before update on public.tienda_sitios
  for each row execute function public.tienda_antes_de_guardar();

alter table public.tienda_sitios    enable row level security;
alter table public.tienda_admins    enable row level security;
alter table public.tienda_versiones enable row level security;

-- La página es pública: cualquiera la lee. Solo el admin de ESA página la cambia. Nadie crea ni borra desde la web.
drop policy if exists tienda_leer on public.tienda_sitios;
create policy tienda_leer on public.tienda_sitios for select using (true);
drop policy if exists tienda_editar on public.tienda_sitios;
create policy tienda_editar on public.tienda_sitios for update to authenticated
  using (public.tienda_es_admin(id)) with check (public.tienda_es_admin(id));

drop policy if exists tienda_admins_yo on public.tienda_admins;
create policy tienda_admins_yo on public.tienda_admins for select to authenticated
  using (lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));

drop policy if exists tienda_versiones_leer on public.tienda_versiones;
create policy tienda_versiones_leer on public.tienda_versiones for select to authenticated
  using (public.tienda_es_admin(tienda_id));

grant select on public.tienda_sitios to anon, authenticated;
grant update (contenido) on public.tienda_sitios to authenticated;
grant select on public.tienda_admins, public.tienda_versiones to authenticated;
revoke execute on function public.tienda_antes_de_guardar() from public, anon, authenticated;

-- Fotos: bucket público "tiendas", carpeta por página (tiendas/malparida/...). Solo su admin sube o borra.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('tiendas', 'tiendas', true, 3145728, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = true, file_size_limit = 3145728, allowed_mime_types = array['image/jpeg','image/png','image/webp'];

drop policy if exists tiendas_subir on storage.objects;
create policy tiendas_subir on storage.objects for insert to authenticated
  with check (bucket_id = 'tiendas' and public.tienda_es_admin((storage.foldername(name))[1]));
drop policy if exists tiendas_borrar on storage.objects;
create policy tiendas_borrar on storage.objects for delete to authenticated
  using (bucket_id = 'tiendas' and public.tienda_es_admin((storage.foldername(name))[1]));

-- Alta de Mal Parida (el contenido arranca vacío = usa lo de fábrica de contenido.js).
insert into public.tienda_sitios (id, nombre) values ('malparida', 'Mal Parida') on conflict (id) do nothing;
-- Cuando Charo pase su mail (y se le cree el usuario con contraseña en Authentication > Users):
-- insert into public.tienda_admins (tienda_id, email) values ('malparida', 'MAIL_DE_CHARO');
