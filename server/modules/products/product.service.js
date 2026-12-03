import {
  getAdminSummary,
  getProductById,
  getRelatedProducts,
  listBrands,
  listCategories,
  listProducts as queryProducts,
} from './product.repository.js';
import { RequestValidationError } from './product.validation.js';

const parseLimit = (value, fallback, maximum) => {
  if (value === undefined) return fallback;
  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed) || parsed < 1 || parsed > maximum) {
    throw new RequestValidationError(`limit must be between 1 and ${maximum}`);
  }
  return parsed;
};

const searchQuery = (value) => typeof value === 'string' ? value.trim() : '';

export const createProductService = (pool) => ({
  listProducts: (query) => queryProducts(pool, {
    ...query,
    q: query.q ?? query.search,
  }),

  searchProducts: (query) => {
    const q = searchQuery(query.q);
    if (!q) throw new RequestValidationError('q is required');
    return queryProducts(pool, { ...query, q, page: 1, limit: 6 });
  },

  listCategories: (query) => listCategories(pool, {
    q: searchQuery(query.q),
    limit: parseLimit(query.limit, 300, 500),
  }),

  listBrands: (query) => listBrands(pool, {
    q: searchQuery(query.q),
    page: parseLimit(query.page, 1, 1000000),
    limit: parseLimit(query.limit, 25, 100),
  }),

  getRelatedProducts: (id) => getRelatedProducts(pool, id),
  getProductById: (id) => getProductById(pool, id),
  getAdminSummary: () => getAdminSummary(pool),
});
