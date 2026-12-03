import { createHash, timingSafeEqual } from 'node:crypto';

const matchesAdminKey = (providedKey, configuredKey) => {
  if (!configuredKey || !providedKey) return false;
  const providedHash = createHash('sha256').update(providedKey).digest();
  const configuredHash = createHash('sha256').update(configuredKey).digest();
  return timingSafeEqual(providedHash, configuredHash);
};

export const createProductController = ({ productService, adminApiKey }) => ({
  listProducts: async (request, response) => {
    response.json(await productService.listProducts(request.query));
  },

  searchProducts: async (request, response) => {
    response.json(await productService.searchProducts(request.query));
  },

  listCategories: async (request, response) => {
    response.json(await productService.listCategories(request.query));
  },

  listBrands: async (request, response) => {
    response.json(await productService.listBrands(request.query));
  },

  getRelatedProducts: async (request, response) => {
    response.json(await productService.getRelatedProducts(request.params.id));
  },

  getProductById: async (request, response) => {
    const product = await productService.getProductById(request.params.id);
    if (!product) return response.status(404).json({ error: 'Product not found' });
    response.json({ item: product });
  },

  getAdminSummary: async (request, response) => {
    if (!adminApiKey) {
      return response.status(503).json({
        error: 'The catalog dashboard is disabled until ADMIN_API_KEY is configured.',
      });
    }
    if (!matchesAdminKey(request.get('x-admin-key'), adminApiKey)) {
      return response.status(401).json({ error: 'A valid catalog admin key is required.' });
    }
    response.json(await productService.getAdminSummary());
  },
});
