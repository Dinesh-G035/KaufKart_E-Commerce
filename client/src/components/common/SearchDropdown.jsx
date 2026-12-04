import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSearch, FiX, FiTrendingUp, FiClock } from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';
import { formatPrice } from '../../utils/helpers';
import { searchProducts } from '../../services/productService';
import ProductImage from './ProductImage';

const SearchDropdown = ({ onClose, isMobile = false, isHeader = false }) => {
  const [query, setQuery] = useState('');
  const [isHeaderOpen, setIsHeaderOpen] = useState(false);
  const [searchState, setSearchState] = useState({ query: '', results: [], error: '' });
  const [recentSearches, setRecentSearches] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('shopkart-recent-searches')) || [];
    } catch {
      return [];
    }
  });
  const inputRef = useRef(null);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isHeader) inputRef.current?.focus();
  }, [isHeader]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsHeaderOpen(false);
        onClose?.();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  useEffect(() => {
    const searchTerm = query.trim();
    if (!searchTerm) return undefined;

    const controller = new AbortController();
    const timer = setTimeout(() => {
      searchProducts(searchTerm, controller.signal)
        .then((results) => setSearchState({ query: searchTerm, results, error: '' }))
        .catch((cause) => {
          if (cause.name !== 'AbortError') {
            setSearchState({ query: searchTerm, results: [], error: cause.message });
          }
        });
    }, 250);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);
  const searchTerm = query.trim();
  const isLoading = Boolean(searchTerm) && searchState.query !== searchTerm;
  const results = searchState.query === searchTerm ? searchState.results : [];
  const searchError = searchState.query === searchTerm ? searchState.error : '';

  const trendingSearches = ['Headphones', 'Sneakers', 'Laptop', 'Sunglasses', 'Watch'];

  const saveRecentSearch = (term) => {
    const updated = [term, ...recentSearches.filter((s) => s !== term)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem('shopkart-recent-searches', JSON.stringify(updated));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      saveRecentSearch(query.trim());
      navigate(`/products?search=${encodeURIComponent(query.trim())}`);
      setQuery('');
      setIsHeaderOpen(false);
      onClose?.();
    }
  };

  const handleProductClick = (product) => {
    saveRecentSearch(product.name);
    navigate(`/product/${product.id}`);
    setQuery('');
    setIsHeaderOpen(false);
    onClose?.();
  };

  const handleSuggestionClick = (term) => {
    saveRecentSearch(term);
    navigate(`/products?search=${encodeURIComponent(term)}`);
    setQuery('');
    setIsHeaderOpen(false);
    onClose?.();
  };

  const clearRecent = () => {
    setRecentSearches([]);
    localStorage.removeItem('shopkart-recent-searches');
  };

  return (
    <div
      ref={dropdownRef}
      className={`${isHeader ? 'relative w-full' : isMobile ? '' : 'absolute left-0 right-0 top-full mt-2'} z-50`}
    >
      <div className={`bg-white ${
        isHeader
          ? 'rounded-xl border border-slate-200 shadow-sm'
          : isMobile ? 'overflow-hidden' : 'overflow-hidden rounded-2xl border border-slate-100 shadow-2xl'
      }`}>
        {/* Search Input */}
        <form onSubmit={handleSubmit} className={`relative flex items-center ${isHeader ? 'overflow-hidden rounded-xl' : ''}`}>
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
            <FiSearch className="h-5 w-5 text-slate-400" />
          </div>
          <input
            ref={inputRef}
            type="text"
            placeholder="Search products, brands, categories..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => isHeader && setIsHeaderOpen(true)}
            className={`block min-w-0 flex-1 bg-white py-3.5 pl-12 text-sm text-slate-900 placeholder-slate-400 focus:outline-none ${
              isHeader ? 'pr-2' : 'border-b border-slate-100 pr-12'
            }`}
          />
          {isHeader && (
            <button
              type="submit"
              aria-label="Search products"
              className="mr-1.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-white transition hover:bg-primary-dark"
            >
              <FiSearch className="h-4 w-4" />
            </button>
          )}
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className={`absolute inset-y-0 flex items-center text-slate-400 transition-colors hover:text-slate-600 ${
                isHeader ? 'right-12' : 'right-0 pr-4'
              }`}
            >
              <FiX className="h-4 w-4" />
            </button>
          )}
        </form>

        {/* Dropdown Content */}
        {(!isHeader || isHeaderOpen) && (
        <div className={`max-h-[70vh] overflow-y-auto ${
          isHeader ? 'absolute left-0 right-0 top-full mt-2 rounded-2xl border border-slate-100 bg-white shadow-2xl' : ''
        }`}>
          {/* Live Results */}
          {query.trim() && isLoading && (
            <p className="p-5 text-center text-sm text-slate-500">Searching the catalog...</p>
          )}

          {query.trim() && searchError && !isLoading && (
            <p role="alert" className="p-5 text-center text-sm text-rose-600">
              Could not search products: {searchError}
            </p>
          )}

          {query.trim() && !isLoading && !searchError && results.length > 0 && (
            <div className="p-3">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2 mb-2">
                Products ({results.length})
              </p>
              {results.map((product) => (
                <button
                  key={product.id}
                  onClick={() => handleProductClick(product)}
                  className="flex items-center gap-3 w-full p-2.5 rounded-xl hover:bg-slate-50 transition-colors text-left group cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-lg bg-slate-50 overflow-hidden shrink-0">
                    <ProductImage
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover mix-blend-multiply"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate group-hover:text-indigo-600 transition-colors">
                      {product.name}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-slate-500">{product.brand || product.source}</span>
                      {product.rating !== null && product.rating !== undefined && (
                        <div className="flex items-center gap-1">
                          <FaStar className="w-3 h-3 text-amber-400" />
                          <span className="text-xs text-slate-500">{product.rating}</span>
                        </div>
                    )}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-bold text-slate-900">{formatPrice(product.price, product.currency)}</p>
                    {product.discount > 0 && (
                      <p className="text-[10px] font-bold text-rose-500">{product.discount}% OFF</p>
                    )}
                  </div>
                </button>
              ))}

              {/* View All Link */}
              <button
                onClick={handleSubmit}
                className="w-full mt-2 py-2.5 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors cursor-pointer"
              >
                View all results for "{query}"
              </button>
            </div>
          )}

          {/* No Results */}
          {query.trim() && !isLoading && !searchError && results.length === 0 && (
            <div className="p-8 text-center">
              <FiSearch className="w-10 h-10 text-slate-200 mx-auto mb-3" />
              <p className="text-sm font-semibold text-slate-900">No results for "{query}"</p>
              <p className="text-xs text-slate-500 mt-1">Try different keywords or check the spelling</p>
            </div>
          )}

          {/* Default State: Recent + Trending */}
          {!query.trim() && (
            <div className="p-3">
              {/* Recent Searches */}
              {recentSearches.length > 0 && (
                <div className="mb-4">
                  <div className="flex items-center justify-between px-2 mb-2">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      Recent Searches
                    </p>
                    <button
                      onClick={clearRecent}
                      className="text-[10px] font-semibold text-slate-400 hover:text-rose-500 transition-colors cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                  {recentSearches.map((term, i) => (
                    <button
                      key={i}
                      onClick={() => handleSuggestionClick(term)}
                      className="flex items-center gap-3 w-full px-3 py-2 rounded-lg hover:bg-slate-50 transition-colors text-left cursor-pointer"
                    >
                      <FiClock className="w-4 h-4 text-slate-300 shrink-0" />
                      <span className="text-sm text-slate-700">{term}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Trending */}
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2 mb-2">
                  Trending Now
                </p>
                <div className="flex flex-wrap gap-2 px-2">
                  {trendingSearches.map((term, i) => (
                    <button
                      key={i}
                      onClick={() => handleSuggestionClick(term)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-50 hover:bg-indigo-50 hover:text-indigo-600 text-sm text-slate-600 transition-colors cursor-pointer"
                    >
                      <FiTrendingUp className="w-3 h-3" />
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
        )}
      </div>
    </div>
  );
};

export default SearchDropdown;
