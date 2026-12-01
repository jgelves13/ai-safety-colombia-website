-- Cierre de los seminarios de octubre de 2026: plan de carrera y encuesta de
-- retroalimentación. Las dos son requisito para el certificado y llegan en el
-- mismo formulario (/seminarios/cierre), así que quien tiene fila aquí cumplió
-- con las dos. Una fila por persona y seminario: la ruta
-- /api/seminarios/cierre hace upsert sobre (seminar, email).
--
-- Se corre desde el SQL Editor de Supabase. La llave de servicio del sitio no
-- puede correr DDL.

create table if not exists public.seminar_closings (
  id bigint generated always as identity primary key,
  submitted_at timestamptz not null default now(),
  -- 'tecnico' o 'futuro'. Viene firmado en el enlace.
  seminar text not null,
  -- Nombre y correo del token firmado.
  name text not null,
  email text not null,
  -- Como quiere que aparezca en el certificado.
  certificate_name text not null,
  -- Plan de carrera (one pager).
  plan_url text not null,
  share_plan boolean not null,
  -- Encuesta.
  recommend smallint not null check (recommend between 0 and 10),
  facilitation smallint not null check (facilitation between 1 and 5),
  weekly_hours text not null,
  interest_change text not null,
  best text not null,
  improve text not null,
  note text
);

create unique index if not exists seminar_closings_seminar_email_idx
  on public.seminar_closings (seminar, email);

alter table public.seminar_closings enable row level security;

-- Quién tiene certificado:
--   select seminar, certificate_name, email from public.seminar_closings
--   order by seminar, certificate_name;
--
-- Quién confirmó cupo y todavía no entrega:
--   select c.seminar, c.name, c.email from public.seminar_confirmations c
--   left join public.seminar_closings s using (seminar, email)
--   where c.takes_spot and s.id is null order by 1, 2;
