import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import ProductGrid from '../components/products/ProductGrid';
import { fetchBrands } from '../services/productService';
import { SORT_OPTIONS, PRICE_RANGES, RATING_FILTERS } from '../utils/constants';

const Products = () => {
  const [searchParams] = useSearchParams();
  const [brandState, setBrandState] = useState({ query: null, items: [], error: '' });
  const {
    products, categories, pagination, loading, error, searchQuery, setSearchQuery,
    selectedCategory, setSelectedCategory, selectedBrand, setSelectedBrand,
    selectedPriceRange, setSelectedPriceRange, selectedRating, setSelectedRating,
    sortBy, setSortBy, page, setPage, resetFilters,
  } = useProducts();

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'All');
    setSearchQuery(searchParams.get('search') || '');
  }, [searchParams, setSearchQuery, setSelectedCategory]);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => {
      fetchBrands({ q: selectedBrand, limit: 8, page: 1 }, controller.signal)
        .then((result) => setBrandState({
          query: selectedBrand,
          items: result.items.map((item) => item.brand),
          error: '',
        }))
        .catch((cause) => {
          if (cause.name !== 'AbortError') {
            setBrandState({ query: selectedBrand, items: [], error: cause.message });
          }
        });
    }, 250);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [selectedBrand]);
  const brandSuggestions = brandState.query === selectedBrand ? brandState.items : [];
  const brandError = brandState.query === selectedBrand ? brandState.error : '';

  const activeFilterCount = useMemo(() => [
    selectedCategory !== 'All',
    Boolean(selectedBrand),
    Boolean(selectedPriceRange),
    Boolean(selectedRating),
    Boolean(searchQuery),
  ].filter(Boolean).length, [
    selectedCategory,
    selectedBrand,
    selectedPriceRange,
    selectedRating,
    searchQuery,
  ]);

  return (
    <div className="min-h-screen bg-slate-50 py-8 md:py-12">
      <div className="container-custom">
        <div className="flex flex-col gap-6 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">Explore the collection</p>
            <h1 className="text-3xl font-bold font-heading text-slate-900 sm:text-4xl">
              {selectedCategory !== 'All' ? selectedCategory : 'All Products'}
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              {loading ? 'Loading...' : `${pagination.total.toLocaleString()} items found`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none transition-all focus:border-primary"
              aria-label="Filter by category"
            >
              <option value="All">All Categories</option>
              {categories.map((category) => (
                <option key={category.id} value={category.name}>{category.name}</option>
              ))}
            </select>

            <input
              type="search"
              list="product-brand-suggestions"
              aria-label="Filter by brand"
              placeholder="Brand"
              value={selectedBrand}
              onChange={(event) => setSelectedBrand(event.target.value)}
              className="w-36 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-primary"
            />
            <datalist id="product-brand-suggestions">
              {brandSuggestions.map((brand) => <option key={brand} value={brand} />)}
            </datalist>

            <select
              value={selectedPriceRange ? selectedPriceRange.label : ''}
              onChange={(event) => {
                const value = event.target.value;
                setSelectedPriceRange(value ? PRICE_RANGES.find((range) => range.label === value) : null);
              }}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none transition-all focus:border-primary"
              aria-label="Filter by price"
            >
              <option value="">Any Price</option>
              {PRICE_RANGES.map((range) => (
                <option key={range.label} value={range.label}>{range.label}</option>
              ))}
            </select>

            <select
              value={selectedRating || ''}
              onChange={(event) => setSelectedRating(event.target.value ? Number(event.target.value) : null)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none transition-all focus:border-primary"
              aria-label="Filter by minimum rating"
            >
              <option value="">Any Rating</option>
              {RATING_FILTERS.map((rating) => (
                <option key={rating} value={rating}>{rating}+ Stars</option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 outline-none transition-all focus:border-primary"
              aria-label="Sort products"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>

            {activeFilterCount > 0 && (
              <button
                onClick={resetFilters}
                className="ml-1 text-sm font-semibold text-rose-600 hover:text-rose-700"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Marketplace listings and prices are dataset snapshots. Confirm the current price and availability with the retailer before purchasing.
        </p>
        {error && (
          <p role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            Could not load the catalog: {error}
          </p>
        )}
        {brandError && (
          <p role="status" className="mt-3 text-sm text-rose-600">
            Brand suggestions are unavailable: {brandError}
          </p>
        )}

        <main className="pt-8">
          <ProductGrid products={products} loading={loading} emptyMessage="No products found" />
          {pagination.totalPages > 1 && (
            <nav aria-label="Product pages" className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                disabled={page <= 1 || loading}
                onClick={() => setPage((current) => current - 1)}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>
              <span className="text-sm text-slate-600">
                Page {pagination.page} of {pagination.totalPages}
              </span>
              <button
                type="button"
                disabled={page >= pagination.totalPages || loading}
                onClick={() => setPage((current) => current + 1)}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </nav>
          )}
        </main>
      </div>
    </div>
  );
};

export default Products;
