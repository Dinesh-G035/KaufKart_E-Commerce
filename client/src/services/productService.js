const request = async (url, { signal, headers } = {}) => {
  const response = await fetch(url, {
    signal,
    headers: { Accept: 'application/json', ...headers },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    const error = new Error(body.error || `Request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }
  return response.json();
};

const toQueryString = (params = {}) => {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') {
      search.set(key, String(value));
    }
  }
  return search.toString();
};

export const fetchProducts = (params = {}, signal) =>
  request(`/api/products?${toQueryString(params)}`, { signal });

export const fetchProductById = async (id, signal) => {
  try {
    const result = await request(`/api/products/${encodeURIComponent(id)}`, { signal });
    return result.item;
  } catch (error) {
    if (error.status === 404) return null;
    throw error;
  }
};

export const fetchRelatedProducts = async (id, signal) => {
  const result = await request(`/api/products/${encodeURIComponent(id)}/related`, { signal });
  return result.items;
};

export const fetchCategories = async (params = {}, signal) => {
  const result = await request(`/api/categories?${toQueryString(params)}`, { signal });
  return result.items;
};

export const fetchBrands = async (params = {}, signal) =>
  request(`/api/brands?${toQueryString(params)}`, { signal });

export const searchProducts = async (query, signal) => {
  const result = await request(`/api/search?${toQueryString({ q: query })}`, { signal });
  return result.items;
};

export const fetchAdminSummary = (adminKey, signal) =>
  request('/api/admin/summary', {
    signal,
    headers: { 'X-Admin-Key': adminKey },
  });
