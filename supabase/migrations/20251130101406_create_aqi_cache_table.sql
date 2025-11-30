/*
  # Create AQI Cache Table

  1. New Tables
    - `aqi_cache`
      - `id` (uuid, primary key) - Unique identifier for each cache entry
      - `city_name` (text) - Name of the city (normalized to lowercase)
      - `api_response` (jsonb) - Complete API response data
      - `aqi_value` (integer) - Air Quality Index value for quick access
      - `cached_at` (timestamptz) - When the data was cached
      - `expires_at` (timestamptz) - When the cache expires (1 hour from cached_at)
      - `created_at` (timestamptz) - Record creation timestamp

  2. Indexes
    - Index on city_name for fast lookups
    - Index on expires_at for efficient cache cleanup

  3. Security
    - Enable RLS on `aqi_cache` table
    - Add policy for public read access (since AQI data is public information)
    - Add policy for service role to manage cache entries
*/

CREATE TABLE IF NOT EXISTS aqi_cache (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  city_name text NOT NULL,
  api_response jsonb NOT NULL,
  aqi_value integer,
  cached_at timestamptz DEFAULT now(),
  expires_at timestamptz DEFAULT (now() + interval '1 hour'),
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_aqi_cache_city_name ON aqi_cache(city_name);
CREATE INDEX IF NOT EXISTS idx_aqi_cache_expires_at ON aqi_cache(expires_at);

ALTER TABLE aqi_cache ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to AQI cache"
  ON aqi_cache FOR SELECT
  TO anon
  USING (expires_at > now());

CREATE POLICY "Allow service role to insert cache entries"
  ON aqi_cache FOR INSERT
  TO service_role
  WITH CHECK (true);

CREATE POLICY "Allow service role to delete expired cache"
  ON aqi_cache FOR DELETE
  TO service_role
  USING (true);