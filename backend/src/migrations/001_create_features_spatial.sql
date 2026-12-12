CREATE EXTENSION IF NOT EXISTS postgis;

CREATE TABLE IF NOT EXISTS features_spatial (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name        VARCHAR(255) NOT NULL,
    category    VARCHAR(100),
    geometry    GEOMETRY(Geometry, 4326) NOT NULL,
    properties  JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_features_spatial_geometry
  ON features_spatial USING GIST (geometry);