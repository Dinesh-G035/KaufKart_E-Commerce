import { FiPlus, FiMinus, FiTrash2, FiExternalLink } from 'react-icons/fi';
import { useCartContext } from '../../context/CartContext';
import { formatPrice } from '../../utils/helpers';
import { Link } from 'react-router-dom';
import ProductImage from '../common/ProductImage';
import { isMarketplaceProduct } from '../../utils/product';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCartContext();
  const isMarketplaceListing = isMarketplaceProduct(item);

  return (
    <div className="flex gap-5 items-center bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 border border-slate-100 mb-4 animate-fadeIn">
      {/* Product Image */}
      <Link to={`/product/${item.id}`} className="shrink-0 group">
        <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden bg-slate-50 relative">
          <ProductImage
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover mix-blend-multiply group-hover:scale-110 transition-transform duration-500 ease-out"
          />
        </div>
      </Link>

      {/* Product Info */}
      <div className="flex-1 min-w-0 flex flex-col justify-between h-full py-1">
        <div>
          <Link to={`/product/${item.id}`}>
            <p className="text-xs text-slate-500 font-semibold uppercase tracking-widest mb-1.5">{item.brand}</p>
            <h3 className="text-lg font-semibold text-slate-900 leading-snug line-clamp-2 hover:text-indigo-600 transition-colors">
              {item.name}
            </h3>
          </Link>

          {/* Price */}
          <div className="flex items-baseline gap-3 mt-2">
            <span className="text-xl font-bold text-slate-900 leading-none">            {formatPrice(item.price, item.currency)}</span>
            {item.originalPrice > item.price && (
              <>
                <span className="text-sm text-slate-400 font-medium line-through hidden sm:inline">
                  {formatPrice(item.originalPrice, item.currency)}
                </span>
                <span className="text-xs font-bold text-rose-500 uppercase tracking-widest">{item.discount}% off</span>
              </>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-5 flex items-center justify-between gap-3">
          {isMarketplaceListing ? (
            <a href={item.productUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700">
              <FiExternalLink className="h-4 w-4" /> View current listing at {item.source}
            </a>
          ) : (
            <div className="flex items-center gap-4 rounded-full border border-slate-100 bg-slate-50 p-1.5">
              <button
                onClick={() => item.quantity > 1 ? updateQuantity(item.id, item.quantity - 1) : removeFromCart(item.id)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm transition-all hover:bg-slate-100 hover:text-indigo-600"
                aria-label={`Decrease ${item.name} quantity`}
              >
                <FiMinus className="h-4 w-4" strokeWidth={2} />
              </button>
              <span className="w-6 text-center text-sm font-bold text-slate-900">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm transition-all hover:bg-slate-100 hover:text-indigo-600"
                aria-label={`Increase ${item.name} quantity`}
              >
                <FiPlus className="h-4 w-4" strokeWidth={2} />
              </button>
            </div>
          )}

          <button
            onClick={() => removeFromCart(item.id)}
            className="flex items-center gap-1.5 p-2 text-sm font-semibold text-slate-400 transition-colors hover:text-rose-500"
            aria-label={`Remove ${item.name} from cart`}
          >
            <FiTrash2 className="h-5 w-5" strokeWidth={1.5} />
            <span className="hidden sm:inline">Remove</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
