import { Router } from 'express';

export const createProductRouter = (controller) => {
  const router = Router();

  router.get('/products', controller.listProducts);
  router.get('/search', controller.searchProducts);
  router.get('/categories', controller.listCategories);
  router.get('/brands', controller.listBrands);
  router.get('/products/:id/related', controller.getRelatedProducts);
  router.get('/products/:id', controller.getProductById);
  router.get('/admin/summary', controller.getAdminSummary);

  return router;
};
