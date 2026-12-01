-- Encuesta anónima para quienes quedaron seleccionados en los seminarios de
-- octubre de 2026 y no alcanzaron la asistencia del certificado
-- (/seminarios/opinion?s=...). No guarda nombre, correo ni IP: solo el
-- seminario y las respuestas.
--
-- Se corre desde el SQL Editor de Supabase.

create table if not exists public.seminar_dropout_feedback (
  id bigint generated always as identity primary key,
  submitted_at timestamptz not null default now(),
  -- 'tecnico' o 'futuro', del enlace.
  seminar text not null,
  -- Ids de lib/seminarios-opinion.ts (DIFICULTADES).
  difficulties text[] not null,
  difficulty_other text,
  change text,
  liked text,
  -- 'si', 'tal-vez' o 'no'.
  come_back text not null,
  note text
);

alter table public.seminar_dropout_feedback enable row level security;
