import { products } from '../data/products';
import { categories } from '../data/categories';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const fetchProducts = async () => {
  await delay(800);
  return products;
};

export const fetchProductById = async (id) => {
  await delay(500);
  return products.find((p) => p.id === parseInt(id)) || null;
};

export const fetchCategories = async () => {
  await delay(400);
  return categories;
};

export const fetchProductsByCategory = async (category) => {
  await delay(600);
  if (category === 'All') return products;
  return products.filter((p) => p.category === category);
};

export const searchProducts = async (query) => {
  await delay(500);
  const q = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
  );
};
