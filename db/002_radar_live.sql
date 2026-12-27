-- Nuevos criterios opcionales. Las filas anteriores siguen siendo válidas.
ALTER TABLE public.radar_catalog_meta
  ADD COLUMN IF NOT EXISTS rubric jsonb,
  ADD COLUMN IF NOT EXISTS bands jsonb,
  ADD COLUMN IF NOT EXISTS generations jsonb;
