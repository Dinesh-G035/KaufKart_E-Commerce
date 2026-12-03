import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchCategories, fetchProducts } from '../services/productService';

export const useProducts = () => {
  const [categories, setCategories] = useState([]);
  const [categoriesError, setCategoriesError] = useState('');
  const [productState, setProductState] = useState({
    key: '',
    products: [],
    pagination: { page: 1, pageSize: 24, total: 0, totalPages: 0 },
    error: '',
  });
  const [searchQuery, setSearchQueryState] = useState('');
  const [selectedCategory, setSelectedCategoryState] = useState('All');
  const [selectedBrand, setSelectedBrandState] = useState('');
  const [selectedPriceRange, setSelectedPriceRangeState] = useState(null);
  const [selectedRating, setSelectedRatingState] = useState(null);
  const [sortBy, setSortByState] = useState('relevance');
  const [page, setPage] = useState(1);

  useEffect(() => {
    const controller = new AbortController();
    fetchCategories({}, controller.signal)
      .then((items) => setCategories(items.map(({ category, productCount }) => ({
        id: category,
        name: category,
        productCount,
      }))))
      .catch((cause) => {
        if (cause.name !== 'AbortError') {
          setCategoriesError(cause.message);
        }
      });
    return () => controller.abort();
  }, []);

  const params = useMemo(() => ({
    page,
    limit: 24,
    q: searchQuery,
    category: selectedCategory === 'All' ? '' : selectedCategory,
    brand: selectedBrand.trim(),
    minPrice: selectedPriceRange?.min,
    maxPrice: Number.isFinite(selectedPriceRange?.max) ? selectedPriceRange.max : undefined,
    minRating: selectedRating,
    sort: sortBy,
  }), [
    page,
    searchQuery,
    selectedCategory,
    selectedBrand,
    selectedPriceRange,
    selectedRating,
    sortBy,
  ]);
  const requestKey = JSON.stringify(params);

  useEffect(() => {
    const controller = new AbortController();
    fetchProducts(params, controller.signal)
      .then((result) => {
        setProductState({
          key: requestKey,
          products: result.items,
          pagination: result.pagination,
          error: '',
        });
      })
      .catch((cause) => {
        if (cause.name !== 'AbortError') {
          setProductState({
            key: requestKey,
            products: [],
            pagination: { page, pageSize: 24, total: 0, totalPages: 0 },
            error: cause.message,
          });
        }
      });
    return () => controller.abort();
  }, [params, requestKey, page]);

  const loading = productState.key !== requestKey;
  const products = loading ? [] : productState.products;
  const pagination = loading
    ? { page, pageSize: 24, total: productState.pagination.total, totalPages: productState.pagination.totalPages }
    : productState.pagination;
  const error = (loading ? '' : productState.error) || categoriesError;

  const updateAndResetPage = useCallback((setter, value) => {
    setter(value);
    setPage(1);
  }, []);

  const setSearchQuery = useCallback((value) => {
    updateAndResetPage(setSearchQueryState, value);
  }, [updateAndResetPage]);
  const setSelectedCategory = useCallback((value) => {
    updateAndResetPage(setSelectedCategoryState, value);
  }, [updateAndResetPage]);
  const setSelectedBrand = useCallback((value) => {
    updateAndResetPage(setSelectedBrandState, value);
  }, [updateAndResetPage]);
  const setSelectedPriceRange = useCallback((value) => {
    updateAndResetPage(setSelectedPriceRangeState, value);
  }, [updateAndResetPage]);
  const setSelectedRating = useCallback((value) => {
    updateAndResetPage(setSelectedRatingState, value);
  }, [updateAndResetPage]);
  const setSortBy = useCallback((value) => {
    updateAndResetPage(setSortByState, value);
  }, [updateAndResetPage]);

  const resetFilters = useCallback(() => {
    setSearchQueryState('');
    setSelectedCategoryState('All');
    setSelectedBrandState('');
    setSelectedPriceRangeState(null);
    setSelectedRatingState(null);
    setSortByState('relevance');
    setPage(1);
  }, []);

  return {
    products,
    categories,
    pagination,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedBrand,
    setSelectedBrand,
    selectedPriceRange,
    setSelectedPriceRange,
    selectedRating,
    setSelectedRating,
    sortBy,
    setSortBy,
    page,
    setPage,
    resetFilters,
  };
};
