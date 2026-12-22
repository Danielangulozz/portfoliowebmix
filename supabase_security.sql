-- Cierra los permisos de escritura: solo tu cuenta puede cambiar proyectos, galería y archivos.
-- Antes, cualquier usuario registrado podía hacerlo.
--
-- Cómo usarlo:
--   1. En Supabase, abre Authentication y desactiva el registro de usuarios nuevos.
--   2. Cambia TU_CORREO_DEL_PANEL (más abajo) por el correo con el que entras a /admin.
--   3. Pega todo en el SQL Editor y ejecútalo.
-- Si el correo no existe, se detiene y no cambia nada. Se puede ejecutar más de una vez.

begin;

-- Quién administra. Sin políticas de RLS: nadie puede leerla ni cambiarla desde la web.
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table public.admins enable row level security;

insert into public.admins (user_id)
select id from auth.users where email = lower('TU_CORREO_DEL_PANEL')
on conflict do nothing;

do $$
begin
  if not exists (select 1 from public.admins) then
    raise exception 'No hay ningún usuario con ese correo. Revisa TU_CORREO_DEL_PANEL.';
  end if;
end $$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- Proyectos y galería: se quitan todas las políticas anteriores y se crean de nuevo.
alter table public.projects enable row level security;
alter table public.gallery enable row level security;

do $$
declare
  p record;
begin
  for p in
    select policyname, tablename from pg_policies
    where schemaname = 'public' and tablename in ('projects', 'gallery')
  loop
    execute format('drop policy %I on public.%I', p.policyname, p.tablename);
  end loop;

  -- Archivos: solo las políticas de escritura de este bucket
  for p in
    select policyname from pg_policies
    where schemaname = 'storage' and tablename = 'objects' and cmd <> 'SELECT'
      and coalesce(qual, '') || coalesce(with_check, '') like '%portfolio-media%'
  loop
    execute format('drop policy %I on storage.objects', p.policyname);
  end loop;
end $$;

create policy "projects: lectura pública" on public.projects for select using (true);
create policy "projects: solo admin" on public.projects for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "gallery: lectura pública" on public.gallery for select using (true);
create policy "gallery: solo admin" on public.gallery for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "portfolio-media: subir solo admin" on storage.objects for insert to authenticated
  with check (bucket_id = 'portfolio-media' and public.is_admin());
create policy "portfolio-media: editar solo admin" on storage.objects for update to authenticated
  using (bucket_id = 'portfolio-media' and public.is_admin())
  with check (bucket_id = 'portfolio-media' and public.is_admin());
create policy "portfolio-media: borrar solo admin" on storage.objects for delete to authenticated
  using (bucket_id = 'portfolio-media' and public.is_admin());

commit;

-- Revisión final: aquí solo deberían salir políticas "solo admin".
select schemaname, tablename, policyname, cmd
from pg_policies
where (schemaname, tablename) in (('public', 'projects'), ('public', 'gallery'), ('storage', 'objects'))
  and cmd <> 'SELECT'
order by 1, 2, 3;
