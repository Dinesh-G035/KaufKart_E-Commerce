import { useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import ProductGrid from '../components/product/ProductGrid';
import { categories } from '../data/categories';
import { SORT_OPTIONS, PRICE_RANGES, RATING_FILTERS } from '../utils/constants';

const Products = () => {
  const [searchParams] = useSearchParams();

  const {
    products, loading, searchQuery, setSearchQuery,
    selectedCategory, setSelectedCategory,
    selectedPriceRange, setSelectedPriceRange,
    selectedRating, setSelectedRating,
    sortBy, setSortBy, resetFilters,
  } = useProducts();

  useEffect(() => {
    const cat = searchParams.get('category');
    const search = searchParams.get('search');
    if (cat) setSelectedCategory(cat);
    if (search) setSearchQuery(search);
  }, [searchParams, setSearchQuery, setSelectedCategory]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (selectedCategory !== 'All') count++;
    if (selectedPriceRange) count++;
    if (selectedRating) count++;
    if (searchQuery) count++;
    return count;
  }, [selectedCategory, selectedPriceRange, selectedRating, searchQuery]);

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
              {loading ? 'Loading...' : `${products.length} items found`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none transition-all focus:border-primary"
            >
              <option value="All">All Categories</option>
              {categories.map(c => (
                <option key={c.name} value={c.name}>{c.name}</option>
              ))}
            </select>

            <select
              value={selectedPriceRange ? selectedPriceRange.label : ''}
              onChange={(e) => {
                const val = e.target.value;
                if (val === '') setSelectedPriceRange(null);
                else setSelectedPriceRange(PRICE_RANGES.find(r => r.label === val));
              }}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none transition-all focus:border-primary"
            >
              <option value="">Any Price</option>
              {PRICE_RANGES.map(range => (
                <option key={range.label} value={range.label}>{range.label}</option>
              ))}
            </select>

            <select
              value={selectedRating || ''}
              onChange={(e) => setSelectedRating(e.target.value ? Number(e.target.value) : null)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none transition-all focus:border-primary"
            >
              <option value="">Any Rating</option>
              {RATING_FILTERS.map(r => (
                <option key={r} value={r}>{r}+ Stars</option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 outline-none transition-all focus:border-primary"
            >
              {SORT_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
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
        <main className="pt-8">
          <ProductGrid
            products={products}
            loading={loading}
            emptyMessage="No products found"
          />
        </main>
      </div>
    </div>
  );
};

export default Products;
