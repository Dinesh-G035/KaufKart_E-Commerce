import '../config/env.js';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'csv-parse/sync';
import { pool } from '../db/connection.js';
import { normalizeProduct, ProductValidationError } from '../modules/products/normalizeProduct.js';

const projectDirectory = fileURLToPath(new URL('../../', import.meta.url));
const columns = [
  'id', 'source', 'source_key', 'source_product_id', 'name', 'brand', 'category',
  'subcategory', 'price', 'original_price', 'discount', 'rating', 'image_url',
  'description', 'source_url', 'currency', 'rating_count',
];
const batchSize = 400;

const readRows = async (filePath) => {
  const content = await readFile(filePath, 'utf8');
  const extension = path.extname(filePath).toLowerCase();
  if (extension === '.json') {
    const rows = JSON.parse(content);
    if (!Array.isArray(rows)) throw new Error('The JSON import file must contain an array of products.');
    return rows;
  }
  if (extension === '.csv') {
    return parse(content, { columns: true, bom: true, skip_empty_lines: true, trim: true });
  }
  throw new Error('Product import accepts only .json or .csv files.');
};

const valuesFor = (product) => [
  product.id,
  product.source,
  product.sourceKey,
  product.sourceProductId,
  product.name,
  product.brand,
  product.category,
  product.subcategory,
  product.price,
  product.originalPrice,
  product.discount,
  product.rating,
  product.imageUrl,
  product.description,
  product.sourceUrl,
  product.currency,
  product.ratingCount,
];

const buildUpsert = (products) => {
  const values = products.flatMap(valuesFor);
  const placeholders = products.map((_, rowIndex) => {
    const first = rowIndex * columns.length;
    return `(${columns.map((__, columnIndex) => `$${first + columnIndex + 1}`).join(', ')})`;
  });
  return {
    text: `INSERT INTO products (${columns.join(', ')})
      VALUES ${placeholders.join(', ')}
      ON CONFLICT (source, source_key) DO UPDATE SET
        source_product_id = EXCLUDED.source_product_id,
        name = EXCLUDED.name,
        brand = EXCLUDED.brand,
        category = EXCLUDED.category,
        subcategory = EXCLUDED.subcategory,
        price = EXCLUDED.price,
        original_price = EXCLUDED.original_price,
        discount = EXCLUDED.discount,
        rating = EXCLUDED.rating,
        image_url = EXCLUDED.image_url,
        description = EXCLUDED.description,
        source_url = EXCLUDED.source_url,
        currency = EXCLUDED.currency,
        rating_count = EXCLUDED.rating_count,
        updated_at = NOW()`,
    values,
  };
};

const main = async () => {
  const filePath = process.argv[2] || process.env.PRODUCTS_IMPORT_FILE;
  if (!filePath) {
    throw new Error('Pass the cleaned JSON/CSV path or set PRODUCTS_IMPORT_FILE.');
  }

  const rawRows = await readRows(path.resolve(projectDirectory, filePath));
  const productsBySourceKey = new Map();
  const rejected = new Map();
  let duplicateRows = 0;

  for (const row of rawRows) {
    try {
      const product = normalizeProduct(row);
      const key = `${product.source}\u001f${product.sourceKey}`;
      if (productsBySourceKey.has(key)) duplicateRows++;
      productsBySourceKey.set(key, product);
    } catch (error) {
      if (!(error instanceof ProductValidationError)) throw error;
      rejected.set(error.message, (rejected.get(error.message) || 0) + 1);
    }
  }

  const products = [...productsBySourceKey.values()];
  if (products.length === 0) {
    throw new Error('The import file contains no valid products.');
  }
  const importedIds = products.map((product) => product.id);
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    for (let offset = 0; offset < products.length; offset += batchSize) {
      const query = buildUpsert(products.slice(offset, offset + batchSize));
      await client.query(query.text, query.values);
    }
    const staleResult = await client.query(
      'DELETE FROM products WHERE NOT (id = ANY($1::text[]))',
      [importedIds]
    );
    const staleCount = staleResult.rowCount;
    await client.query('COMMIT');
    console.log(`Removed ${staleCount} stale products not present in the import file.`);
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }

  console.log(`Imported ${products.length} products from ${filePath}.`);
  console.log(`Duplicate source records merged: ${duplicateRows}.`);
  console.log(`Invalid rows skipped: ${[...rejected.values()].reduce((sum, count) => sum + count, 0)}.`);
  for (const [reason, count] of rejected) console.log(`  ${reason}: ${count}`);
};

try {
  await main();
} catch (error) {
  console.error('Product import failed:', error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
