CREATE TABLE products (
  id TEXT PRIMARY KEY,
  source TEXT NOT NULL,
  source_key TEXT NOT NULL,
  source_product_id TEXT,
  name TEXT NOT NULL,
  brand TEXT,
  category TEXT,
  subcategory TEXT,
  price NUMERIC(14, 2) NOT NULL CHECK (price > 0),
  original_price NUMERIC(14, 2) CHECK (original_price IS NULL OR original_price > 0),
  discount NUMERIC(5, 2) CHECK (discount IS NULL OR (discount >= 0 AND discount <= 100)),
  rating NUMERIC(2, 1) CHECK (rating IS NULL OR (rating >= 0 AND rating <= 5)),
  image_url TEXT,
  description TEXT,
  source_url TEXT NOT NULL,
  currency CHAR(3),
  rating_count INTEGER CHECK (rating_count IS NULL OR rating_count >= 0),
  price_as_of TIMESTAMPTZ,
  is_price_live BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT products_source_key_unique UNIQUE (source, source_key)
);

CREATE INDEX products_category_idx ON products (category);
CREATE INDEX products_brand_idx ON products (brand);
CREATE INDEX products_price_idx ON products (price);
CREATE INDEX products_rating_idx ON products (rating DESC NULLS LAST);
CREATE INDEX products_source_idx ON products (source);
CREATE INDEX products_source_url_idx ON products (source_url);
CREATE INDEX products_name_search_idx ON products USING GIN (to_tsvector('simple', name));
