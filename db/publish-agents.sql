-- Una llamada parametrizada por publicación. $1 es el lote. $2 contiene la rúbrica
-- solo en una sincronización completa. $3 habilita la simulación sin escrituras.
WITH incoming AS (
  SELECT * FROM jsonb_populate_recordset(NULL::public.radar_products, $1::jsonb)
), blocked AS (
  SELECT p.slug FROM public.radar_products p JOIN incoming i USING (slug)
  WHERE NOT p.published OR p.reviewed_at > i.reviewed_at
), batch AS (
  SELECT * FROM incoming WHERE NOT EXISTS (SELECT FROM blocked) AND NOT $3::boolean
), products AS (
  INSERT INTO public.radar_products AS p SELECT * FROM batch
  ON CONFLICT (slug) DO UPDATE SET
    name=excluded.name, maker=excluded.maker, tagline=excluded.tagline, summary=excluded.summary,
    description=excluded.description, website=excluded.website, repo=excluded.repo, docs=excluded.docs,
    category=excluded.category, cat_label=excluded.cat_label, license_type=excluded.license_type,
    license=excluded.license, pricing=excluded.pricing, price_label=excluded.price_label,
    price_note=excluded.price_note, setup=excluded.setup, setup_label=excluded.setup_label,
    maturity=excluded.maturity, maturity_label=excluded.maturity_label, platforms=excluded.platforms,
    models=excluded.models, channels=excluded.channels, is_reference=excluded.is_reference, kind=excluded.kind,
    total=excluded.total, tier=excluded.tier, agency=excluded.agency, confidence=excluded.confidence,
    dimensions=excluded.dimensions, pillars=excluded.pillars, strengths=excluded.strengths,
    weaknesses=excluded.weaknesses, comparison=excluded.comparison, featured=excluded.featured,
    reviewed_at=excluded.reviewed_at, payload=excluded.payload, updated_at=now()
  WHERE p.published AND p.reviewed_at <= excluded.reviewed_at
  RETURNING *
), links AS (
  INSERT INTO public.radar_product_sources(product_slug,label,url,kind,checked_at)
  SELECT p.slug, s->>'label', s->>'url', coalesce(s->>'kind','official'),
         coalesce(s->>'accessedAt',p.reviewed_at::text)::date
  FROM products p CROSS JOIN LATERAL jsonb_array_elements(p.payload->'sources') s
  ON CONFLICT (product_slug,url) DO UPDATE SET label=excluded.label,kind=excluded.kind,checked_at=excluded.checked_at
  RETURNING product_slug
), retired AS (
  -- Solo enlaces reemplazados por la nueva revisión. Conserva las fuentes manuales.
  DELETE FROM public.radar_product_sources s USING public.radar_products old, products p
  WHERE s.product_slug=p.slug AND old.slug=p.slug
    AND EXISTS (SELECT FROM jsonb_array_elements(old.payload->'sources') l WHERE l->>'url'=s.url)
    AND NOT EXISTS (SELECT FROM jsonb_array_elements(p.payload->'sources') l WHERE l->>'url'=s.url)
), history AS (
  INSERT INTO public.radar_product_revisions
    (product_slug, reviewed_at, total, tier, agency, dimensions, pillars, notes, payload)
  SELECT p.slug,p.reviewed_at,p.total,p.tier,p.agency,p.dimensions,p.pillars,
         coalesce(p.payload->>'release_impact','Revisión de catálogo'),p.payload
  FROM products p WHERE NOT EXISTS (
    SELECT FROM public.radar_product_revisions r
    WHERE r.product_slug=p.slug AND r.reviewed_at=p.reviewed_at AND r.payload=p.payload
  )
  RETURNING product_slug
), settings AS (
  SELECT * FROM jsonb_populate_record(NULL::public.radar_catalog_meta, $2::jsonb)
), metadata AS (
  INSERT INTO public.radar_catalog_meta
    (id,reference,dimensions,pillars,tiers,calibration,limits,excluded,included,ranking_rule,rubric,bands,generations)
  SELECT 'main',reference,dimensions,pillars,tiers,calibration,limits,excluded,included,ranking_rule,rubric,bands,generations
  FROM settings WHERE $2::jsonb IS NOT NULL AND EXISTS (SELECT FROM products)
  ON CONFLICT (id) DO UPDATE SET reference=excluded.reference,dimensions=excluded.dimensions,
    pillars=excluded.pillars,tiers=excluded.tiers,calibration=excluded.calibration,
    limits=excluded.limits,excluded=excluded.excluded,included=excluded.included,
    ranking_rule=excluded.ranking_rule,rubric=excluded.rubric,bands=excluded.bands,
    generations=excluded.generations,generated_at=now(),updated_at=now()
), stamp AS (
  UPDATE public.radar_catalog_meta SET generated_at=now(),updated_at=now()
  WHERE id='main' AND $2::jsonb IS NULL AND EXISTS (SELECT FROM products)
)
SELECT (SELECT count(*)::integer FROM incoming) AS received,
       (SELECT array_agg(slug) FROM blocked) AS blocked,
       (SELECT count(*)::integer FROM products) AS products,
       (SELECT count(*)::integer FROM links) AS sources,
       (SELECT count(*)::integer FROM history) AS revisions;
