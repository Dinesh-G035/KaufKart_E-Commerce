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
    const requestedSort = searchParams.get('sort');
    setSortBy(SORT_OPTIONS.some((option) => option.value === requestedSort) ? requestedSort : 'relevance');
  }, [searchParams, setSearchQuery, setSelectedCategory, setSortBy]);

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

        <main className="grid gap-8 pt-8 lg:grid-cols-[220px_minmax(0,1fr)]">
          <aside className="hidden self-start rounded-2xl border border-slate-200 bg-white p-5 lg:block">
            <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-sm font-bold text-slate-900">Filters</h2>
              {activeFilterCount > 0 && (
                <button onClick={resetFilters} className="text-xs font-bold text-primary hover:text-primary-dark">
                  Clear all
                </button>
              )}
            </div>

            <div className="mb-6">
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">Category</p>
              <div className="space-y-1">
                <button
                  onClick={() => setSelectedCategory('All')}
                  className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${selectedCategory === 'All' ? 'bg-primary-light font-bold text-primary' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  All products
                </button>
                {categories.slice(0, 12).map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.name)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition ${selectedCategory === category.name ? 'bg-primary-light font-bold text-primary' : 'text-slate-600 hover:bg-slate-50'}`}
                  >
                    <span className="truncate">{category.name}</span>
                    <span className="ml-2 text-[10px] text-slate-400">{category.productCount}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6 border-t border-slate-100 pt-5">
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">Price</p>
              <div className="space-y-1">
                {[null, ...PRICE_RANGES].map((range, index) => {
                  const label = range?.label || 'Any price';
                  const active = range ? selectedPriceRange?.label === range.label : !selectedPriceRange;
                  return (
                    <button
                      key={label}
                      onClick={() => setSelectedPriceRange(range)}
                      className={`block w-full rounded-lg px-3 py-2 text-left text-sm ${active ? 'font-bold text-primary' : 'text-slate-600 hover:bg-slate-50'}`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-slate-100 pt-5">
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">Minimum rating</p>
              {[null, ...RATING_FILTERS].map((rating) => (
                <button
                  key={rating || 'all'}
                  onClick={() => setSelectedRating(rating)}
                  className={`block w-full rounded-lg px-3 py-2 text-left text-sm ${rating === selectedRating ? 'font-bold text-primary' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  {rating ? `${rating}+ stars` : 'Any rating'}
                </button>
              ))}
            </div>
          </aside>

          <div className="min-w-0">
            <div className="mb-5 flex items-center justify-between border-b border-slate-200 pb-4 lg:hidden">
              <select
                value={selectedCategory}
                onChange={(event) => setSelectedCategory(event.target.value)}
                className="max-w-[55%] rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
              >
                <option value="All">All categories</option>
                {categories.map((category) => <option key={category.id} value={category.name}>{category.name}</option>)}
              </select>
              <span className="text-xs text-slate-500">{pagination.total.toLocaleString()} listings</span>
            </div>

            <ProductGrid products={products} loading={loading} emptyMessage="No products found" />
            {pagination.totalPages > 1 && (
              <nav aria-label="Product pages" className="mt-10 flex items-center justify-center gap-3">
                <button
                  type="button"
                  disabled={page <= 1 || loading}
                  onClick={() => setPage((current) => current - 1)}
                  className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>
                <span className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white">
                  {pagination.page} / {pagination.totalPages}
                </span>
                <button
                  type="button"
                  disabled={page >= pagination.totalPages || loading}
                  onClick={() => setPage((current) => current + 1)}
                  className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </nav>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Products;
