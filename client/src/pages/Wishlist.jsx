import { Link, useNavigate } from 'react-router-dom';
import { FiHeart, FiShoppingCart, FiTrash2, FiArrowLeft, FiExternalLink } from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';
import { useWishlistContext } from '../context/WishlistContext';
import { useCartContext } from '../context/CartContext';
import Button from '../components/common/Button';
import EmptyState from '../components/common/EmptyState';
import { formatPrice } from '../utils/helpers';
import ProductImage from '../components/common/ProductImage';
import { isMarketplaceProduct } from '../utils/product';

const WishlistCard = ({ product, onRemove, onMoveToCart, inCart }) => (
  <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg">
    {product.discount > 0 && (
      <span className="absolute left-3 top-3 z-10 rounded-full bg-rose-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
        {product.discount}% OFF
      </span>
    )}
    <button onClick={() => onRemove(product.id)}
      className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-rose-500 shadow-sm transition-all hover:bg-rose-50 hover:scale-110 cursor-pointer"
      aria-label="Remove from wishlist">
      <FiHeart className="w-4 h-4 fill-current" />
    </button>
    <Link to={`/product/${product.id}`} className="relative block aspect-square overflow-hidden bg-slate-50 p-4 sm:p-5">
      <ProductImage src={product.image} alt={product.name} className="h-full w-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105" />
    </Link>
    <div className="flex flex-1 flex-col p-4 sm:p-5">
      <Link to={`/product/${product.id}`} className="mb-3 block">
        <p className="text-[11px] text-slate-500 font-semibold uppercase tracking-widest mb-1.5">{product.brand || 'Marketplace listing'}</p>
        <h3 className="min-h-11 text-sm font-semibold leading-5 text-slate-900 line-clamp-2 group-hover:text-indigo-600 transition-colors duration-300 sm:text-base">{product.name}</h3>
      </Link>
      <div className="mb-4 flex items-center gap-2">
        {product.rating !== null && product.rating !== undefined ? (
          <>
            <div className="flex items-center gap-1 text-amber-500"><FaStar className="w-3.5 h-3.5" /><span className="text-xs font-bold text-slate-700">{product.rating}</span></div>
            {product.reviews > 0 && <span className="text-xs text-slate-500 font-medium">{product.reviews.toLocaleString()} reviews</span>}
          </>
        ) : <span className="text-xs text-slate-400">No rating supplied</span>}
      </div>
      <div className="mb-4 flex flex-col">
        {product.originalPrice > product.price && <span className="text-xs text-slate-400 line-through font-medium mb-0.5">{formatPrice(product.originalPrice, product.currency)}</span>}
        <span className="text-xl font-bold text-slate-900 leading-none">{formatPrice(product.price, product.currency)}</span>
      </div>
      <div className="mt-auto">
        {isMarketplaceProduct(product) ? (
          <a
            href={product.productUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-600"
          >
            <FiExternalLink className="w-4 h-4" /> View at {product.source}
          </a>
        ) : (
          <button onClick={() => onMoveToCart(product)}
            className={`flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition-all duration-300 cursor-pointer ${inCart ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-slate-900 text-white hover:bg-indigo-600 hover:shadow-lg hover:shadow-indigo-600/20'}`}
            disabled={inCart}>
            <FiShoppingCart className="w-4 h-4" />
            {inCart ? 'Already in Cart' : 'Move to Cart'}
          </button>
        )}
      </div>
    </div>
  </article>
);

const Wishlist = () => {
  const { wishlistItems, removeFromWishlist, clearWishlist } = useWishlistContext();
  const { addToCart, isInCart } = useCartContext();
  const navigate = useNavigate();

  const handleMoveToCart = (product) => {
    if (!isInCart(product.id)) addToCart(product);
    removeFromWishlist(product.id);
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="container-custom py-16 md:py-24 animate-fadeIn min-h-[60vh] flex flex-col items-center justify-center">
        <EmptyState icon={FiHeart} title="Your wishlist is empty" message="Save your favorite items by tapping the heart icon on any product." actionLabel="Discover Products" onAction={() => navigate('/products')} />
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-10 md:py-16 animate-fadeIn">
      <div className="container-custom">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 font-heading tracking-tight">My Wishlist</h1>
            <p className="text-sm font-medium text-slate-500 mt-2">{wishlistItems.length} saved item{wishlistItems.length !== 1 ? 's' : ''}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/products"><Button variant="outline" size="md" icon={FiArrowLeft}>Continue Shopping</Button></Link>
            <button onClick={clearWishlist} className="text-sm font-semibold text-slate-700 hover:text-rose-500 transition-colors p-2 flex items-center gap-2 cursor-pointer">
              <FiTrash2 className="w-4 h-4" /> Clear All
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
          {wishlistItems.map((product) => (
            <WishlistCard key={product.id} product={product} onRemove={removeFromWishlist} onMoveToCart={handleMoveToCart} inCart={isInCart(product.id)} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
