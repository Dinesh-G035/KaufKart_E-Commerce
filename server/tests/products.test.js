import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { createApp } from '../app.js';
import { normalizeProduct, ProductValidationError } from '../modules/products/normalizeProduct.js';
import { buildProductListQueries } from '../modules/products/product.repository.js';

test('normalizes marketplace identity and keeps absent product data empty', () => {
  const product = normalizeProduct({
    source: 'Flipkart',
    sourceProductId: 'SKU-42',
    name: 'Example item',
    price: '1,299.50',
    productUrl: 'https://retailer.example/item',
    rating: '',
    image: '',
  });

  assert.equal(product.id, 'flipkart:SKU-42');
  assert.equal(product.sourceKey, 'SKU-42');
  assert.equal(product.price, 1299.5);
  assert.equal(product.rating, null);
  assert.equal(product.imageUrl, null);
});

test('rejects marketplace rows without a valid purchase URL', () => {
  assert.throws(
    () => normalizeProduct({
      source: 'Flipkart',
      name: 'Example item',
      price: 100,
      productUrl: 'javascript:alert(1)',
    }),
    ProductValidationError
  );
  assert.throws(() => normalizeProduct(null), ProductValidationError);
});

test('keeps count and data query bind values aligned when relevance sorting adds a bind', () => {
  const built = buildProductListQueries({
    q: 'headphones',
    category: 'Electronics',
    brand: 'sony',
    minPrice: '500',
    minRating: '4',
    sort: 'relevance',
    page: '2',
    limit: '12',
  });

  assert.deepEqual(built.countValues, ['%headphones%', 'Electronics', '%sony%', 500, 4]);
  assert.deepEqual(built.dataValues, ['%headphones%', 'Electronics', '%sony%', 500, 4, '%headphones%', 12, 12]);
  assert.match(built.dataSql, /ORDER BY CASE WHEN name ILIKE \$6/);
  assert.match(built.countSql, /rating >= \$5/);
  assert.match(built.countSql, /brand ILIKE \$3/);
});

test('builds ordering for every supported catalog sort', () => {
  const expectedOrder = {
    relevance: 'name ASC',
    'price-asc': 'price ASC, id ASC',
    'price-desc': 'price DESC, id ASC',
    'rating-desc': 'rating DESC NULLS LAST, rating_count DESC NULLS LAST, name ASC',
    'rating-count-desc': 'rating_count DESC NULLS LAST, rating DESC NULLS LAST, name ASC',
    'discount-desc': 'discount DESC NULLS LAST, name ASC',
    'name-asc': 'name ASC, id ASC',
  };

  for (const [sort, order] of Object.entries(expectedOrder)) {
    const { dataSql } = buildProductListQueries({ sort });
    assert.ok(dataSql.includes(`ORDER BY ${order}`), `sort "${sort}" should use its configured order`);
  }
});

test('does not add an unused bind when relevance sorting has no search query', () => {
  const built = buildProductListQueries({ sort: 'relevance', limit: '1' });

  assert.deepEqual(built.dataValues, [1, 0]);
  assert.match(built.dataSql, /ORDER BY name ASC/);
});

test('rejects unsupported sort and unsafe pagination values', () => {
  assert.throws(
    () => buildProductListQueries({ sort: 'price-random' }),
    /sort must be one of/
  );
  assert.throws(
    () => buildProductListQueries({ page: '0' }),
    /page values must be between/
  );
});

test('serves paginated products and protects the catalog summary endpoint', async (context) => {
  const pool = {
    query: async (sql, values) => {
      if (
        sql.includes('COUNT(*)::int AS total')
        || sql.includes('COUNT(DISTINCT brand)::int AS total')
      ) {
        return { rows: [{ total: 1 }] };
      }
      if (sql.includes('FROM products WHERE id = $1') && values[0] === 'missing') {
        return { rows: [] };
      }
      return {
        rows: [{
          id: 'flipkart:SKU-42',
          source: 'Flipkart',
          source_product_id: 'SKU-42',
          name: 'Example item',
          price: '1299.50',
          source_url: 'https://retailer.example/item',
          currency: 'INR',
          is_price_live: false,
        }],
      };
    },
  };
  const server = createApp({ pool, adminApiKey: 'secret-key' }).listen(0, '127.0.0.1');
  context.after(() => new Promise((resolve) => server.close(resolve)));
  await new Promise((resolve) => server.once('listening', resolve));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;

  if (existsSync(new URL('../../client/dist/index.html', import.meta.url))) {
    const frontendResponse = await fetch(baseUrl, { headers: { Accept: 'text/html' } });
    assert.equal(frontendResponse.status, 200);
    assert.match(await frontendResponse.text(), /KaufKart/);
  }

  const productResponse = await fetch(`${baseUrl}/api/products?limit=1`);
  assert.equal(productResponse.status, 200);
  const productResult = await productResponse.json();
  assert.equal(productResult.items[0].sourceProductId, 'SKU-42');
  assert.equal(productResult.pagination.total, 1);
  assert.equal(productResult.items[0].isPriceLive, false);

  const endpointPaths = [
    '/api/health',
    '/api/search?q=example',
    '/api/categories',
    '/api/brands',
    '/api/products/flipkart%3ASKU-42/related',
    '/api/products/flipkart%3ASKU-42',
  ];
  for (const endpointPath of endpointPaths) {
    const response = await fetch(`${baseUrl}${endpointPath}`);
    assert.equal(response.status, 200, `${endpointPath} should remain available`);
  }

  const missingProductResponse = await fetch(`${baseUrl}/api/products/missing`);
  assert.equal(missingProductResponse.status, 404);
  const missingSearchResponse = await fetch(`${baseUrl}/api/search`);
  assert.equal(missingSearchResponse.status, 400);
  const invalidCategoryLimitResponse = await fetch(`${baseUrl}/api/categories?limit=501`);
  assert.equal(invalidCategoryLimitResponse.status, 400);

  const adminResponse = await fetch(`${baseUrl}/api/admin/summary`);
  assert.equal(adminResponse.status, 401);
  const authorizedAdminResponse = await fetch(`${baseUrl}/api/admin/summary`, {
    headers: { 'x-admin-key': 'secret-key' },
  });
  assert.equal(authorizedAdminResponse.status, 200);
});
