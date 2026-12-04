import { RequestValidationError } from './product.validation.js';

const SORTS = {
  relevance: (searchPlaceholder) => searchPlaceholder
    ? `CASE WHEN name ILIKE ${searchPlaceholder} THEN 0
         WHEN brand ILIKE ${searchPlaceholder} THEN 1 ELSE 2 END, name ASC`
    : 'name ASC',
  'price-asc': 'price ASC, id ASC',
  'price-desc': 'price DESC, id ASC',
  'rating-desc': 'rating DESC NULLS LAST, rating_count DESC NULLS LAST, name ASC',
  'rating-count-desc': 'rating_count DESC NULLS LAST, rating DESC NULLS LAST, name ASC',
  'discount-desc': 'discount DESC NULLS LAST, name ASC',
  'name-asc': 'name ASC, id ASC',
};

const parseNumber = (value, name, { min = 0, max = Number.MAX_SAFE_INTEGER } = {}) => {
  if (value === undefined || value === '') return null;
  const number = Number(value);
  if (!Number.isFinite(number) || number < min || number > max) {
    throw new RequestValidationError(`${name} must be between ${min} and ${max}`);
  }
  return number;
};

const parsePage = (value, fallback, maximum) => {
  const page = value === undefined ? fallback : Number(value);
  if (!Number.isSafeInteger(page) || page < 1 || page > maximum) {
    throw new RequestValidationError(`page values must be between 1 and ${maximum}`);
  }
  return page;
};

const nullableNumber = (value) => value === null || value === undefined ? null : Number(value);

export const toProduct = (row) => ({
  id: row.id,
  sourceProductId: row.source_product_id,
  name: row.name,
  brand: row.brand,
  category: row.category,
  subcategory: row.subcategory,
  price: Number(row.price),
  originalPrice: nullableNumber(row.original_price),
  discount: nullableNumber(row.discount),
  rating: nullableNumber(row.rating),
  reviews: nullableNumber(row.rating_count),
  ratingCount: nullableNumber(row.rating_count),
  image: row.image_url,
  description: row.description,
  source: row.source,
  productUrl: row.source_url,
  currency: row.currency,
  priceAsOf: row.price_as_of,
  isPriceLive: row.is_price_live,
  specifications: {},
});

export const buildProductListQueries = (query) => {
  const page = parsePage(query.page, 1, 1000000);
  const pageSize = parsePage(query.pageSize ?? query.limit, 24, 60);
  const search = typeof query.q === 'string' ? query.q.trim() : '';
  if (search.length > 120) throw new RequestValidationError('q must be 120 characters or fewer');

  const filters = [];
  const values = [];
  const bind = (value) => {
    values.push(value);
    return `$${values.length}`;
  };

  if (search) {
    const placeholder = bind(`%${search}%`);
    filters.push(`(name ILIKE ${placeholder} OR brand ILIKE ${placeholder}
      OR category ILIKE ${placeholder} OR subcategory ILIKE ${placeholder}
      OR description ILIKE ${placeholder})`);
  }

  for (const [field, column, maxLength] of [
    ['category', 'category', 200],
    ['brand', 'brand', 200],
    ['source', 'source', 100],
  ]) {
    const value = typeof query[field] === 'string' ? query[field].trim() : '';
    if (value) {
      if (value.length > maxLength) throw new RequestValidationError(`${field} is too long`);
      filters.push(field === 'brand'
        ? `${column} ILIKE ${bind(`%${value}%`)}`
        : `${column} = ${bind(value)}`);
    }
  }

  const minPrice = parseNumber(query.minPrice, 'minPrice');
  const maxPrice = parseNumber(query.maxPrice, 'maxPrice');
  const minRating = parseNumber(query.minRating, 'minRating', { max: 5 });
  const minDiscount = parseNumber(query.minDiscount, 'minDiscount', { max: 100 });
  if (minPrice !== null && maxPrice !== null && minPrice > maxPrice) {
    throw new RequestValidationError('minPrice cannot be greater than maxPrice');
  }
  if (minPrice !== null) filters.push(`price >= ${bind(minPrice)}`);
  if (maxPrice !== null) filters.push(`price <= ${bind(maxPrice)}`);
  if (minRating !== null) filters.push(`rating >= ${bind(minRating)}`);
  if (minDiscount !== null) filters.push(`discount >= ${bind(minDiscount)}`);

  const sort = query.sort || 'relevance';
  if (!Object.hasOwn(SORTS, sort)) {
    throw new RequestValidationError(`sort must be one of: ${Object.keys(SORTS).join(', ')}`);
  }

  const where = filters.length ? `WHERE ${filters.join(' AND ')}` : '';
  const countSql = `SELECT COUNT(*)::int AS total FROM products ${where}`;
  const countValues = [...values];
  let orderSql;
  if (sort === 'relevance') {
    const searchPlaceholder = search ? bind(`%${search}%`) : null;
    orderSql = SORTS[sort](search ? searchPlaceholder : null);
  } else {
    orderSql = SORTS[sort];
  }
  const dataValues = [...values, pageSize, (page - 1) * pageSize];
  const dataSql = `SELECT id, source, source_product_id, name, brand, category, subcategory,
      price, original_price, discount, rating, rating_count, image_url, description,
      source_url, currency, price_as_of, is_price_live
    FROM products ${where}
    ORDER BY ${orderSql}
    LIMIT $${dataValues.length - 1} OFFSET $${dataValues.length}`;

  return {
    countSql,
    countValues,
    dataSql,
    dataValues,
    page,
    pageSize,
  };
};

export const listProducts = async (pool, query) => {
  const built = buildProductListQueries(query);
  const [countResult, productsResult] = await Promise.all([
    pool.query(built.countSql, built.countValues),
    pool.query(built.dataSql, built.dataValues),
  ]);
  const total = Number(countResult.rows[0].total);
  return {
    items: productsResult.rows.map(toProduct),
    pagination: {
      page: built.page,
      pageSize: built.pageSize,
      total,
      totalPages: Math.ceil(total / built.pageSize),
    },
  };
};

export const listCategories = async (pool, { q, limit }) => {
  const values = [];
  let where = 'WHERE category IS NOT NULL AND category <> \'\'';
  if (q) {
    values.push(`%${q.slice(0, 120)}%`);
    where += ' AND category ILIKE $1';
  }
  values.push(limit);
  const result = await pool.query(
    `SELECT category, COUNT(*)::int AS "productCount"
     FROM products ${where}
     GROUP BY category
     ORDER BY "productCount" DESC, category ASC
     LIMIT $${values.length}`,
    values
  );
  return { items: result.rows };
};

export const listBrands = async (pool, { q, page, limit }) => {
  const values = [];
  let where = 'WHERE brand IS NOT NULL AND brand <> \'\'';
  if (q) {
    values.push(`%${q.slice(0, 120)}%`);
    where += ' AND brand ILIKE $1';
  }
  const countResult = await pool.query(
    `SELECT COUNT(DISTINCT brand)::int AS total FROM products ${where}`,
    values
  );
  const total = Number(countResult.rows[0].total);
  const listValues = [...values, limit, (page - 1) * limit];
  const result = await pool.query(
    `SELECT brand, COUNT(*)::int AS "productCount"
     FROM products ${where}
     GROUP BY brand
     ORDER BY brand ASC
     LIMIT $${listValues.length - 1} OFFSET $${listValues.length}`,
    listValues
  );
  return {
    items: result.rows,
    pagination: { page, pageSize: limit, total, totalPages: Math.ceil(total / limit) },
  };
};

export const getRelatedProducts = async (pool, id) => {
  const result = await pool.query(
    `SELECT id, source, source_product_id, name, brand, category, subcategory,
        price, original_price, discount, rating, rating_count, image_url, description,
        source_url, currency, price_as_of, is_price_live
     FROM products
     WHERE category = (SELECT category FROM products WHERE id = $1)
       AND id <> $1
     ORDER BY rating_count DESC NULLS LAST, rating DESC NULLS LAST, name ASC
     LIMIT 8`,
    [id]
  );
  return { items: result.rows.map(toProduct) };
};

export const getProductById = async (pool, id) => {
  const result = await pool.query(
    `SELECT id, source, source_product_id, name, brand, category, subcategory,
        price, original_price, discount, rating, rating_count, image_url, description,
        source_url, currency, price_as_of, is_price_live
     FROM products WHERE id = $1`,
    [id]
  );
  return result.rows[0] ? toProduct(result.rows[0]) : null;
};

export const getAdminSummary = async (pool) => {
  const [summaryResult, sourcesResult] = await Promise.all([
    pool.query(
      `SELECT COUNT(*)::int AS "totalProducts",
          COUNT(DISTINCT category)::int AS "categoryCount",
          COUNT(DISTINCT brand)::int AS "brandCount",
          COUNT(*) FILTER (WHERE image_url IS NULL)::int AS "missingImages",
          COUNT(*) FILTER (WHERE rating IS NULL)::int AS "missingRatings",
          COUNT(*) FILTER (WHERE description IS NULL)::int AS "missingDescriptions",
          COUNT(*) FILTER (WHERE is_price_live)::int AS "livePrices"
       FROM products`
    ),
    pool.query(
      `SELECT source, COUNT(*)::int AS count
       FROM products GROUP BY source ORDER BY source ASC`
    ),
  ]);
  return {
    ...summaryResult.rows[0],
    sources: sourcesResult.rows,
  };
};
