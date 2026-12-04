import { createHash } from 'node:crypto';

export class ProductValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ProductValidationError';
  }
}

const textValue = (value) => {
  if (value === null || value === undefined) return null;
  const text = String(value).trim();
  return text || null;
};

const numberValue = (value) => {
  if (value === null || value === undefined || String(value).trim() === '') return null;
  const number = Number(String(value).replaceAll(',', ''));
  return Number.isFinite(number) ? number : null;
};

const validHttpUrl = (value, field, required = false) => {
  const text = textValue(value);
  if (!text) {
    if (required) throw new ProductValidationError(`${field} is required`);
    return null;
  }

  let url;
  try {
    url = new URL(text);
  } catch {
    if (required) throw new ProductValidationError(`${field} must be a valid HTTP(S) URL`);
    return null;
  }

  if (!['http:', 'https:'].includes(url.protocol)) {
    if (required) throw new ProductValidationError(`${field} must be a valid HTTP(S) URL`);
    return null;
  }

  return text;
};

const validImageUrl = (value) => {
  const text = textValue(value);
  if (!text) return null;
  if (text.startsWith('/')) return text;
  return validHttpUrl(text, 'image', false);
};

const fallbackKey = (source, productUrl, name, brand, category) => {
  const identity = productUrl || [name, brand || '', category || ''].join('\u001f');
  const digest = createHash('sha256').update(`${source}\u001f${identity}`).digest('hex');
  return `generated-${digest}`;
};

export const normalizeProduct = (row) => {
  if (!row || typeof row !== 'object' || Array.isArray(row)) {
    throw new ProductValidationError('row must be a product object');
  }
  const name = textValue(row.name);
  const source = textValue(row.source);
  if (!name) throw new ProductValidationError('name is required');
  if (!source) throw new ProductValidationError('source is required');

  const price = numberValue(row.price);
  if (price === null || price <= 0) {
    throw new ProductValidationError('price must be a positive number');
  }

  const sourceUrl = validHttpUrl(row.productUrl ?? row.product_url, 'productUrl', true);
  const imageUrl = validImageUrl(row.image ?? row.image_url);
  const sourceProductId = textValue(row.sourceProductId ?? row.source_product_id);
  const brand = textValue(row.brand);
  const category = textValue(row.category);
  const sourceKey = sourceProductId || fallbackKey(source, sourceUrl, name, brand, category);
  const originalPrice = numberValue(row.originalPrice ?? row.original_price);
  const discount = numberValue(row.discount);
  const rating = numberValue(row.rating);
  const ratingCount = numberValue(row.ratingCount ?? row.rating_count);
  const currency = textValue(row.currency);

  if (discount !== null && (discount < 0 || discount > 100)) {
    throw new ProductValidationError('discount must be between 0 and 100');
  }
  if (rating !== null && (rating < 0 || rating > 5)) {
    throw new ProductValidationError('rating must be between 0 and 5');
  }
  if (ratingCount !== null && (!Number.isInteger(ratingCount) || ratingCount < 0)) {
    throw new ProductValidationError('ratingCount must be a non-negative integer');
  }
  if (currency && !/^[A-Z]{3}$/.test(currency)) {
    throw new ProductValidationError('currency must be a three-letter ISO code');
  }

  return {
    id: `${source.toLowerCase()}:${sourceKey}`,
    source,
    sourceKey,
    sourceProductId,
    name,
    brand,
    category,
    subcategory: textValue(row.subcategory),
    price,
    originalPrice: originalPrice !== null && originalPrice > 0 ? originalPrice : null,
    discount,
    rating,
    imageUrl,
    description: textValue(row.description),
    sourceUrl,
    currency,
    ratingCount,
  };
};
