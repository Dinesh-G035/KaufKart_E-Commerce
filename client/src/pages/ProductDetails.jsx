import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FiHeart, FiShare2, FiTruck, FiShield, FiRefreshCw, FiChevronRight, FiCheck, FiExternalLink } from 'react-icons/fi';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';
import { useCartContext } from '../context/CartContext';
import { useWishlistContext } from '../context/WishlistContext';
import { useRecentlyViewed } from '../hooks/useRecentlyViewed';
import { formatPrice } from '../utils/helpers';
import Button from '../components/common/Button';
import ProductGrid from '../components/products/ProductGrid';
import Loader from '../components/common/Loader';
import ProductImage from '../components/common/ProductImage';
import { fetchProductById, fetchRelatedProducts } from '../services/productService';
import { isMarketplaceProduct } from '../utils/product';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCartContext();
  const { toggleWishlist, isInWishlist } = useWishlistContext();
  const [productState, setProductState] = useState({
    id: null,
    product: null,
    relatedProducts: [],
    error: '',
  });
  const loading = productState.id !== id;
  const product = loading ? null : productState.product;
  const relatedProducts = loading ? [] : productState.relatedProducts;
  const error = loading ? '' : productState.error;
  const [selectedTab, setSelectedTab] = useState('description');
  const { addRecentlyViewed } = useRecentlyViewed();

  useEffect(() => {
    window.scrollTo(0, 0);
    const controller = new AbortController();
    fetchProductById(id, controller.signal)
      .then((result) => {
        if (controller.signal.aborted) return;
        if (!result) {
          setProductState({ id, product: null, relatedProducts: [], error: '' });
          return;
        }
        setProductState({ id, product: result, relatedProducts: [], error: '' });
        addRecentlyViewed(result.id);
        fetchRelatedProducts(result.id, controller.signal)
          .then((items) => {
            if (!controller.signal.aborted) {
              setProductState((current) => current.id === id
                ? { ...current, relatedProducts: items }
                : current);
            }
          })
          .catch((cause) => {
            if (!controller.signal.aborted) {
              setProductState((current) => current.id === id
                ? { ...current, error: cause.message }
                : current);
            }
          });
      })
      .catch((cause) => {
        if (cause.name !== 'AbortError' && !controller.signal.aborted) {
          setProductState({ id, product: null, relatedProducts: [], error: cause.message });
        }
      });
    return () => controller.abort();
  }, [id, addRecentlyViewed]);

  const renderStars = (rating) => {
    const stars = [];
    const full = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    for (let i = 0; i < full; i++) stars.push(<FaStar key={`f${i}`} className="w-4 h-4 text-amber-400" />);
    if (hasHalf) stars.push(<FaStarHalfAlt key="h" className="w-4 h-4 text-amber-400" />);
    for (let i = stars.length; i < 5; i++) stars.push(<FaRegStar key={`e${i}`} className="w-4 h-4 text-slate-300" />);
    return stars;
  };

  if (loading) return <Loader fullScreen text="Preparing details..." />;

  if (!product) {
    return (
      <div className="container-custom py-24 text-center min-h-[50vh] flex flex-col justify-center items-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-4 font-heading tracking-tight">Product Unavailable</h2>
        <p role={error ? 'alert' : undefined} className="text-slate-500 mb-8 max-w-md mx-auto">
          {error ? `Could not load this product: ${error}` : 'This item is no longer available or the link is broken.'}
        </p>
        <Button size="lg" onClick={() => navigate('/products')}>Browse Directory</Button>
      </div>
    );
  }

  return (
    <div className="bg-white pb-20 animate-fadeIn">
      {/* Breadcrumb */}
      <div className="container-custom py-6">
        <nav className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
          <Link to="/" className="hover:text-indigo-600 transition-colors">Home</Link>
          <FiChevronRight className="w-3.5 h-3.5 opacity-50" />
          <Link to="/products" className="hover:text-indigo-600 transition-colors">Shop</Link>
          <FiChevronRight className="w-3.5 h-3.5 opacity-50" />
          {product.category && (
            <Link to={`/products?category=${encodeURIComponent(product.category)}`} className="hover:text-indigo-600 transition-colors">{product.category}</Link>
          )}
        </nav>
      </div>

      {/* Product Section */}
      <div className="container-custom pb-16">
        {error && (
          <p role="alert" className="mb-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
            Product details loaded, but related products could not be loaded: {error}
          </p>
        )}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Image Side */}
          <div className="relative bg-slate-50 rounded-3xl p-8 md:p-12 flex items-center justify-center aspect-square lg:aspect-auto lg:h-[650px] shadow-inner">
            <ProductImage
              src={product.image}
              alt={product.name}
              className="max-w-full max-h-full object-contain mix-blend-multiply drop-shadow-xl hover:scale-105 transition-transform duration-700 ease-out"
            />
            {product.discount > 0 && (
              <span className="absolute top-6 left-6 bg-rose-500 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-sm">
                {product.discount}% OFF
              </span>
            )}
            <div className="absolute top-6 right-6 flex flex-col gap-3">
              <button
                onClick={() => toggleWishlist(product)}
                className={`w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center transition-all cursor-pointer hover:scale-110 ${
                  isInWishlist(product.id)
                    ? 'text-rose-500 hover:bg-rose-50'
                    : 'text-slate-400 hover:bg-rose-50 hover:text-rose-500'
                }`}
                aria-label={isInWishlist(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <FiHeart className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-current' : ''}`} strokeWidth={2} />
              </button>
              <button className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-indigo-50 hover:text-indigo-600 text-slate-400 transition-all cursor-pointer">
                <FiShare2 className="w-5 h-5" strokeWidth={2} />
              </button>
            </div>
          </div>

          {/* Info Side */}
          <div className="flex flex-col pt-4 lg:py-10">
            <p className="text-sm text-indigo-600 font-bold tracking-widest uppercase mb-3">{product.brand || product.source}</p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 font-heading leading-[1.1] tracking-tight mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-8">
              {product.rating !== null && product.rating !== undefined ? (
                <>
                  <div className="flex">{renderStars(product.rating)}</div>
                  <span className="text-sm font-bold text-slate-900">{product.rating}</span>
                  {product.reviews > 0 && <span className="text-sm text-slate-500 font-medium">({product.reviews.toLocaleString()} Reviews)</span>}
                </>
              ) : <span className="text-sm text-slate-400">No rating supplied by the retailer</span>}
            </div>

            {/* Price */}
            <div className="flex items-end gap-4 mb-6">
              <span className="text-4xl font-bold text-slate-900 tracking-tight leading-none">{formatPrice(product.price, product.currency)}</span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-xl text-slate-400 font-medium line-through mb-1">{formatPrice(product.originalPrice, product.currency)}</span>
                </>
              )}
            </div>
            {isMarketplaceProduct(product) ? (
              <p className="mb-8 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
                This is a {product.source} listing. Its price and availability are dataset snapshots, not live offers. Confirm current details with the retailer before purchasing.
              </p>
            ) : (
              <p className="text-sm text-slate-500 mb-8 font-medium">Taxes included. <span className="text-indigo-600 underline cursor-pointer">Shipping calculated at checkout.</span></p>
            )}

            {/* Highlights Box */}
            {!isMarketplaceProduct(product) && <div className="bg-slate-50 rounded-2xl p-6 grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10 border border-slate-100">
              <div className="flex flex-row sm:flex-col items-center sm:items-start gap-4 sm:gap-2">
                <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-indigo-600 shrink-0">
                  <FiTruck className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Complimentary</h4>
                  <p className="text-xs text-slate-500">Standard Shipping</p>
                </div>
              </div>
              <div className="flex flex-row sm:flex-col items-center sm:items-start gap-4 sm:gap-2">
                <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-emerald-500 shrink-0">
                  <FiRefreshCw className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">14-Day Returns</h4>
                  <p className="text-xs text-slate-500">No questions asked</p>
                </div>
              </div>
              <div className="flex flex-row sm:flex-col items-center sm:items-start gap-4 sm:gap-2">
                <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-amber-500 shrink-0">
                  <FiShield className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">2-Year Warranty</h4>
                  <p className="text-xs text-slate-500">Quality guaranteed</p>
                </div>
              </div>
            </div>}

            {/* Action Buttons */}
            {isMarketplaceProduct(product) ? (
              <a
                href={product.productUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mb-10 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-4 text-base font-semibold text-white transition-colors hover:bg-indigo-600 sm:w-auto"
              >
                <FiExternalLink className="h-5 w-5" /> Check retailer listing
              </a>
            ) : <div className="flex flex-col sm:flex-row gap-4 mb-10">
              {isInCart(product.id) ? (
                <Button variant="outline" size="xl" className="flex-1 cursor-default pointer-events-none border-emerald-500 text-emerald-600">
                  <FiCheck className="w-5 h-5 mr-1" strokeWidth={2} /> Added to Bag
                </Button>
              ) : (
                <Button
                  onClick={() => addToCart(product)}
                  variant="primary"
                  size="xl"
                  className="flex-1 shadow-lg shadow-indigo-600/20 hover:shadow-xl hover:shadow-indigo-600/30"
                >
                  Add to Bag
                </Button>
              )}
              <Button
                variant="dark"
                size="xl"
                className="flex-1"
                onClick={() => {
                  addToCart(product);
                  navigate('/cart');
                }}
              >
                Checkout Now
              </Button>
            </div>}
          </div>
        </div>

        {/* Fancy Tabs */}
        <div className="mt-1 xl:mt-24 pt-16 border-t border-slate-100">
          <div className="flex gap-8 border-b border-slate-200 mb-3 overflow-x-auto no-scrollbar">
            {['description', 'specifications', 'reviews'].map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`text-sm lg:text-base font-bold pb-4 transition-all capitalize whitespace-nowrap cursor-pointer ${
                  selectedTab === tab
                    ? 'text-indigo-600 border-b-2 border-indigo-600'
                    : 'text-slate-400 hover:text-slate-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="animate-fadeIn">
            {selectedTab === 'description' && (
              <p className="text-base text-slate-600 leading-loose max-w-6xl">{product.description || 'No description was supplied by the retailer.'}</p>
            )}
            {selectedTab === 'specifications' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-12">
                {Object.entries(product.specifications || {}).length > 0 ? Object.entries(product.specifications || {}).map(([key, value]) => (
                  <div key={key} className="flex flex-col py-3 border-b border-slate-100 last:border-0 sm:last:border-b-0">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{key}</span>
                    <span className="text-sm font-semibold text-slate-900">{value}</span>
                  </div>
                )) : <p className="text-sm text-slate-500">No specifications were supplied.</p>}
              </div>
            )}
            {selectedTab === 'reviews' && (
              <div className="flex flex-col sm:flex-row items-center gap-10 py-8 bg-slate-50 rounded-3xl p-8 max-w-2xl">
                <div className="text-center">
                  {product.rating !== null && product.rating !== undefined ? (
                    <>
                      <span className="text-6xl font-bold text-slate-900 tracking-tighter">{product.rating}</span>
                      <div className="flex justify-center mt-2 mb-2">{renderStars(product.rating)}</div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{(product.reviews || 0).toLocaleString()} reviews</p>
                    </>
                  ) : <p className="text-sm text-slate-500">No rating information was supplied by the retailer.</p>}
                </div>
                {isMarketplaceProduct(product) && product.rating !== null && product.rating !== undefined && (
                  <p className="flex-1 text-sm text-slate-500">
                    The imported catalog includes an overall retailer rating only; rating breakdowns are not available.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="pt-16 border-t border-slate-100">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 font-heading tracking-tight mb-8">You may also like</h2>
            <ProductGrid products={relatedProducts} loading={false} />
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
