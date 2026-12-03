import { useEffect } from 'react';
import { FiX, FiShoppingCart, FiHeart, FiExternalLink } from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';
import Button from './Button';
import { useCartContext } from '../../context/CartContext';
import { useWishlistContext } from '../../context/WishlistContext';
import { formatPrice } from '../../utils/helpers';
import { useNavigate } from 'react-router-dom';
import ProductImage from './ProductImage';
import { isMarketplaceProduct } from '../../utils/product';

const QuickViewModal = ({ product, isOpen, onClose }) => {
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCartContext();
  const { toggleWishlist, isInWishlist } = useWishlistContext();

  // Close on escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;
  const wishlisted = isInWishlist(product.id);
  const inCart = isInCart(product.id);
  const isMarketplaceListing = isMarketplaceProduct(product);

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 animate-fadeIn mt-12">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto animate-scaleIn overflow-hidden flex flex-col md:flex-row">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-white shadow-sm transition-all cursor-pointer"
        >
          <FiX className="w-5 h-5" />
        </button>

        {/* Image Section */}
        <div className="w-full md:w-1/2 bg-slate-50 relative p-8 flex items-center justify-center min-h-[300px]">
          {product.discount > 0 && (
            <span className="absolute top-6 left-6 z-10 bg-rose-500 text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
              {product.discount}% OFF
            </span>
          )}
          <ProductImage
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-contain mix-blend-multiply drop-shadow-xl"
          />
        </div>

        {/* Details Section */}
        <div className="w-full md:w-1/2 p-8 md:p-10 flex flex-col justify-center">
          <p className="text-xs text-indigo-600 font-bold uppercase tracking-widest mb-2">
            {product.brand || 'Marketplace listing'}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-heading leading-tight mb-4">
            {product.name}
          </h2>

          <div className="mb-6 flex items-center gap-2">
            {product.rating !== null && product.rating !== undefined ? (
              <>
                <div className="flex items-center gap-1 text-amber-500">
                  <FaStar className="w-4 h-4" />
                  <span className="text-sm font-bold text-slate-700">{product.rating}</span>
                </div>
                {product.reviews > 0 && (
                  <span className="text-sm text-slate-500 font-medium">
                    ({product.reviews.toLocaleString()} reviews)
                  </span>
                )}
              </>
            ) : <span className="text-sm text-slate-400">No rating supplied</span>}
          </div>

          <div className="flex items-end gap-3 mb-6">
            <span className="text-3xl font-bold text-slate-900 leading-none">
              {formatPrice(product.price, product.currency)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-lg text-slate-400 font-medium line-through mb-0.5">
                {formatPrice(product.originalPrice, product.currency)}
              </span>
            )}
          </div>

          <p className="text-slate-600 text-sm leading-relaxed mb-8 line-clamp-4">
            {product.description || 'No description was supplied by the marketplace.'}
          </p>

          {isMarketplaceListing && (
            <p className="mb-5 rounded-xl bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
              Price and availability are dataset snapshots. Confirm details with {product.source} before purchasing.
            </p>
          )}

          <div className="mt-auto flex flex-col sm:flex-row gap-3">
            {isMarketplaceListing ? (
              <a
                href={product.productUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-600"
              >
                <FiExternalLink className="h-4 w-4" />
                View at {product.source}
              </a>
            ) : (
              <Button
                onClick={() => addToCart(product)}
                variant="primary"
                size="lg"
                className={`flex-1 ${inCart ? 'bg-slate-100 text-slate-400 border-none shadow-none cursor-not-allowed' : 'shadow-lg shadow-indigo-600/20'}`}
                disabled={inCart}
                icon={FiShoppingCart}
              >
                {inCart ? 'In Cart' : 'Add to Cart'}
              </Button>
            )}
            
            <button
              onClick={() => toggleWishlist(product)}
              className={`h-12 px-6 rounded-xl border-2 flex items-center justify-center gap-2 font-semibold transition-all cursor-pointer ${
                wishlisted 
                  ? 'border-rose-500 text-rose-500 bg-rose-50' 
                  : 'border-slate-200 text-slate-600 hover:border-rose-500 hover:text-rose-500'
              }`}
            >
              <FiHeart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-100">
            <button 
              onClick={() => {
                onClose();
                navigate(`/product/${product.id}`);
              }}
              className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors cursor-pointer"
            >
              View Full Details &rarr;
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;
