import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { createProductController } from './modules/products/product.controller.js';
import { RequestValidationError } from './modules/products/product.validation.js';
import { createProductService } from './modules/products/product.service.js';
import { createProductRouter } from './modules/products/product.routes.js';

const distDirectory = fileURLToPath(new URL('../client/dist/', import.meta.url));

export const createApp = ({ pool, adminApiKey = process.env.ADMIN_API_KEY } = {}) => {
  if (!pool || typeof pool.query !== 'function') {
    throw new Error('createApp requires a PostgreSQL-compatible pool');
  }

  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', async (_request, response) => {
    await pool.query('SELECT 1');
    response.json({ status: 'ok' });
  });

  const productService = createProductService(pool);
  const productController = createProductController({ productService, adminApiKey });
  app.use('/api', createProductRouter(productController));

  app.use('/api', (_request, response) => {
    response.status(404).json({ error: 'API route not found' });
  });

  if (existsSync(path.join(distDirectory, 'index.html'))) {
    app.use(express.static(distDirectory));
    app.use((request, response, next) => {
      if (request.method === 'GET' && request.accepts('html')) {
        return response.sendFile(path.join(distDirectory, 'index.html'));
      }
      next();
    });
  }

  app.use((error, _request, response, next) => {
    void next;
    if (error instanceof RequestValidationError) {
      return response.status(400).json({ error: error.message });
    }
    console.error('Request failed:', error.message);
    response.status(500).json({ error: 'Request failed. Check the server logs.' });
  });

  return app;
};
