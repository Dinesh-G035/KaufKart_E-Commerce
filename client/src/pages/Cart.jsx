import { Link } from 'react-router-dom';
import { FiShoppingBag, FiTrash2, FiArrowLeft, FiTag, FiShield } from 'react-icons/fi';
import { useCartContext } from '../context/CartContext';
import CartItem from '../components/cart/CartItem';
import Button from '../components/common/Button';
import EmptyState from '../components/common/EmptyState';
import { formatPrice } from '../utils/helpers';
import { isMarketplaceProduct } from '../utils/product';

const Cart = () => {
  const { cartItems, cartTotal, cartOriginalTotal, cartSavings, cartCount, clearCart } = useCartContext();
  const containsMarketplaceListing = cartItems.some(isMarketplaceProduct);

  if (cartItems.length === 0) {
    return (
      <div className="container-custom py-16 md:py-24 animate-fadeIn min-h-[60vh] flex flex-col items-center justify-center">
        <EmptyState 
          icon={FiShoppingBag} 
          title="Your shopping bag is empty"
          message="Discover our latest collections and find your new favorites today."
          actionLabel="Explore Collections" 
          onAction={() => window.location.href = '/products'} 
        />
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-10 md:py-16 animate-fadeIn">
      <div className="container-custom">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 font-heading tracking-tight">Shopping Bag</h1>
            <p className="text-sm font-medium text-slate-500 mt-2">{cartCount} item{cartCount !== 1 ? 's' : ''} • Free returns within 14 days</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/products">
              <Button variant="outline" size="md" icon={FiArrowLeft}>
                Continue Shopping
              </Button>
            </Link>
            <button onClick={clearCart} className="text-sm font-semibold text-slate-700 hover:text-rose-500 transition-colors p-2 flex items-center gap-2 cursor-pointer">
              <FiTrash2 className="w-4 h-4" /> Clear All
            </button>
          </div>
        </div>

        {containsMarketplaceListing && (
          <p role="alert" className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
            Your bag contains a third-party marketplace listing. It cannot be checked out through KaufKart. Open the retailer listing or remove it before checkout.
          </p>
        )}

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Cart Items List */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-4">
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          {/* Order Summary Side */}
          <div className="lg:col-span-5 xl:col-span-4 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 sticky top-24">
            <h2 className="text-xl font-bold text-slate-900 mb-8 font-heading tracking-tight">Order Summary</h2>
            
            <div className="space-y-4 text-base text-slate-600 mb-8">
              <div className="flex justify-between items-center">
                <span>Subtotal</span>
                <span className="font-semibold text-slate-900">{formatPrice(cartOriginalTotal)}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span>Discount</span>
                <span className="font-semibold text-rose-500">− {formatPrice(cartSavings)}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span>Shipping</span>
                <span className="font-semibold text-emerald-500 uppercase tracking-widest text-sm">Complimentary</span>
              </div>
            </div>
            
            <div className="border-t border-slate-100 pt-6 mb-8">
              <div className="flex justify-between items-end mb-2">
                <span className="text-lg font-bold text-slate-900">Total</span>
                <span className="text-3xl font-bold text-slate-900 tracking-tight leading-none">{formatPrice(cartTotal)}</span>
              </div>
              <p className="text-xs text-slate-400 text-right mt-1">Including all applicable taxes</p>
            </div>
            
            {containsMarketplaceListing ? (
              <Button size="xl" fullWidth disabled className="mb-6">
                Remove marketplace listing to continue
              </Button>
            ) : (
              <Link to="/checkout">
                <Button size="xl" fullWidth className="mb-6 shadow-md shadow-indigo-600/20 hover:shadow-xl hover:shadow-indigo-600/30">
                  Checkout Now
                </Button>
              </Link>
            )}
            
            <div className="flex flex-col gap-4 text-xs text-slate-500">
              <div className="flex items-center justify-center gap-2 bg-slate-50 py-3 rounded-xl border border-slate-100">
                <FiShield className="w-4 h-4 text-emerald-500" strokeWidth={2} /> 
                <span className="font-medium">Secure SSL Encrypted Checkout</span>
              </div>
              {cartSavings > 0 && (
                <div className="flex items-center justify-center gap-2 text-rose-600 bg-rose-50 py-3 rounded-xl border border-rose-100">
                  <FiTag className="w-4 h-4 shrink-0" />
                  <span className="font-medium">You saved {formatPrice(cartSavings)} on this order</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
