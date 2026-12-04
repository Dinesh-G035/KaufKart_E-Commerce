import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiHeart, FiEye, FiExternalLink } from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';
import { useCartContext } from '../../context/CartContext';
import { useWishlistContext } from '../../context/WishlistContext';
import { formatPrice } from '../../utils/helpers';
import QuickViewModal from '../common/QuickViewModal';
import ProductImage from '../common/ProductImage';
import { isMarketplaceProduct } from '../../utils/product';

const ProductCard = ({ product }) => {
  const { addToCart, isInCart } = useCartContext();
  const { toggleWishlist, isInWishlist } = useWishlistContext();
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const wishlisted = isInWishlist(product.id);
  const isMarketplaceListing = isMarketplaceProduct(product);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden border-b border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_18px_45px_rgba(11,41,71,0.10)] sm:rounded-[18px] sm:border">
      {/* Discount Badge */}
      {product.discount > 0 && (
        <span className="absolute left-3 top-3 z-10 rounded-md bg-rose-500 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-white shadow-sm">
          {product.discount}% OFF
        </span>
      )}

      {/* Wishlist Heart */}
      <button
        onClick={(e) => {
          e.preventDefault();
          toggleWishlist(product);
        }}
        className={`absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm transition-all duration-300 cursor-pointer hover:scale-110 ${
          wishlisted
            ? 'text-rose-500 hover:bg-rose-50'
            : 'text-slate-300 hover:text-rose-500 hover:bg-rose-50'
        }`}
        aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
      >
        <FiHeart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
      </button>

      <div className="relative aspect-[1/0.88] overflow-hidden border-b border-slate-100 bg-[#f7f8fa] p-5 sm:p-6">
        <Link to={`/product/${product.id}`} className="flex h-full w-full items-center justify-center">
          <ProductImage
            src={product.image}
            alt={product.name}
            className="h-full w-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        <div className="absolute inset-x-3 bottom-3 z-10 hidden justify-center translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 md:flex">
          <button
            onClick={() => setIsQuickViewOpen(true)}
            className="flex items-center justify-center gap-2 rounded-full bg-white/95 px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-lg backdrop-blur hover:bg-slate-900 hover:text-white transition-all"
          >
            <FiEye className="w-4 h-4" /> Quick View
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <Link to={`/product/${product.id}`} className="mb-3 block">
          <p className="text-[11px] text-slate-500 font-semibold uppercase tracking-widest mb-1.5">
            {product.brand || 'Marketplace listing'}
          </p>
          <h3 className="min-h-11 text-sm font-semibold leading-5 text-slate-900 line-clamp-2 group-hover:text-indigo-600 transition-colors duration-300 sm:text-base">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="mb-4 flex min-h-5 items-center gap-2">
          {product.rating !== null && product.rating !== undefined ? (
            <>
              <div className="flex items-center gap-1 text-amber-500">
                <FaStar className="w-3.5 h-3.5" />
                <span className="text-xs font-bold text-slate-700">{product.rating}</span>
              </div>
              {product.reviews > 0 && (
                <>
                  <span className="w-1 h-1 rounded-full bg-slate-200"></span>
                  <span className="text-xs text-slate-500 font-medium">
                    {product.reviews.toLocaleString()} reviews
                  </span>
                </>
              )}
            </>
          ) : (
            <span className="text-xs text-slate-400">No rating supplied</span>
          )}
        </div>

        {/* Price & CTA Action row */}
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
          <div className="flex flex-col">
            {product.originalPrice > product.price && (
              <span className="text-xs text-slate-400 line-through font-medium mb-0.5">
                {formatPrice(product.originalPrice, product.currency)}
              </span>
            )}
            <span className="text-lg font-bold leading-none text-slate-900 sm:text-xl">
              {formatPrice(product.price, product.currency)}
            </span>
          </div>

          {isMarketplaceListing ? (
            <a
              href={product.productUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-slate-900 px-3 text-xs font-semibold text-white transition-colors hover:bg-indigo-600"
              aria-label={`View ${product.name} at ${product.source}`}
            >
              <FiExternalLink className="h-4 w-4" />
              <span className="hidden sm:inline">View deal</span>
            </a>
          ) : (
            <button
              onClick={() => addToCart(product)}
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                isInCart(product.id)
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  : 'bg-slate-900 text-white hover:bg-indigo-600 hover:shadow-lg hover:shadow-indigo-600/20 hover:-translate-y-1 cursor-pointer'
              }`}
              disabled={isInCart(product.id)}
              aria-label="Add to Cart"
            >
              <FiShoppingCart className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      <QuickViewModal 
        product={product} 
        isOpen={isQuickViewOpen} 
        onClose={() => setIsQuickViewOpen(false)}
      />
    </article>
  );
};

export default ProductCard;
