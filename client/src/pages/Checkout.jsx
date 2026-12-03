import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiCheck, FiShield, FiArrowLeft, FiMapPin, FiCreditCard } from 'react-icons/fi';
import { useCartContext } from '../context/CartContext';
import Button from '../components/common/Button';
import { formatPrice } from '../utils/helpers';
import { useAuthContext } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { isMarketplaceProduct } from '../utils/product';

const Checkout = () => {
  const { cartItems, cartTotal, cartOriginalTotal, cartSavings, clearCart } = useCartContext();
  const { user } = useAuthContext();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');
  const containsMarketplaceListing = cartItems.some(isMarketplaceProduct);

  const [form, setForm] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    paymentMethod: 'cod',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!form.email.trim()) newErrors.email = 'Email is required';
    if (!form.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^\d{10}$/.test(form.phone.trim())) newErrors.phone = 'Enter a valid 10-digit number';
    if (!form.address.trim()) newErrors.address = 'Address is required';
    if (!form.city.trim()) newErrors.city = 'City is required';
    if (!form.state.trim()) newErrors.state = 'State is required';
    if (!form.pincode.trim()) newErrors.pincode = 'PIN code is required';
    else if (!/^\d{6}$/.test(form.pincode.trim())) newErrors.pincode = 'Enter a valid 6-digit PIN code';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 2000));
    const id = 'KK' + Date.now().toString(36).toUpperCase();
    setOrderId(id);
    setOrderPlaced(true);
    clearCart();
    setIsSubmitting(false);
    toast.success('Order placed successfully!');
  };

  const shippingFee = cartTotal >= 499 ? 0 : 49;
  const grandTotal = cartTotal + shippingFee;

  if (cartItems.length === 0 && !orderPlaced) {
    navigate('/cart');
    return null;
  }

  if (containsMarketplaceListing && !orderPlaced) {
    return (
      <div className="container-custom flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
        <h1 className="mb-4 text-3xl font-bold text-slate-900">Retailer purchase required</h1>
        <p className="mb-8 max-w-xl text-slate-600">
          Marketplace products are listed for discovery only and cannot be purchased through KaufKart checkout. Open the retailer link on the product page or remove the listing from your bag.
        </p>
        <Link to="/cart">
          <Button size="lg">Review your bag</Button>
        </Link>
      </div>
    );
  }

  // Order success screen
  if (orderPlaced) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center animate-fadeIn">
        <div className="bg-white rounded-3xl shadow-xl p-10 md:p-16 max-w-lg w-full text-center border border-slate-100">
          <div className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-6">
            <FiCheck className="w-10 h-10 text-emerald-500" strokeWidth={2.5} />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 font-heading mb-3">Order Confirmed!</h1>
          <p className="text-slate-500 mb-2">Thank you for shopping with us.</p>
          <div className="inline-flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-full text-sm font-semibold text-slate-700 mb-8">
            Order ID: <span className="text-indigo-600">{orderId}</span>
          </div>
          <p className="text-sm text-slate-400 mb-8">You will receive an order confirmation email shortly.</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button variant="primary" size="lg" fullWidth onClick={() => navigate('/products')}>Continue Shopping</Button>
            <Button variant="outline" size="lg" fullWidth onClick={() => navigate('/')}>Back to Home</Button>
          </div>
        </div>
      </div>
    );
  }

  const InputField = ({ label, name, type = 'text', placeholder, icon: Icon }) => (
    <div className="w-full">
      <label className="block text-sm font-semibold text-slate-700 mb-1.5">{label} <span className="text-rose-500">*</span></label>
      <div className="relative">
        {Icon && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"><Icon className="w-4 h-4" /></span>}
        <input type={type} name={name} value={form[name]} onChange={handleChange} placeholder={placeholder}
          className={`w-full rounded-xl border text-sm py-3 transition-all outline-none ${Icon ? 'pl-10 pr-4' : 'px-4'} ${errors[name] ? 'border-rose-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-100' : 'border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100'}`} />
      </div>
      {errors[name] && <p className="mt-1 text-xs text-rose-500 font-medium">{errors[name]}</p>}
    </div>
  );

  return (
    <div className="bg-slate-50 min-h-screen py-8 md:py-14 animate-fadeIn">
      <div className="px-4 sm:px-6 md:px-10 lg:px-20 max-w-7xl mx-auto">
        <button onClick={() => navigate('/cart')} className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-indigo-600 mb-8 transition-colors cursor-pointer">
          <FiArrowLeft className="w-4 h-4" /> Back to Cart
        </button>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 font-heading tracking-tight mb-10">Checkout</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Form Side */}
            <div className="lg:col-span-7 xl:col-span-8 space-y-8">
              {/* Contact */}
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-slate-100">
                <h2 className="text-lg font-bold text-slate-900 mb-6 font-heading">Contact Information</h2>
                <div className="grid sm:grid-cols-2 gap-5">
                  <InputField label="Full Name" name="fullName" placeholder="John Doe" />
                  <InputField label="Email" name="email" type="email" placeholder="john@example.com" />
                  <InputField label="Phone" name="phone" type="tel" placeholder="9876543210" />
                </div>
              </div>

              {/* Shipping */}
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-slate-100">
                <h2 className="text-lg font-bold text-slate-900 mb-6 font-heading flex items-center gap-2">
                  <FiMapPin className="w-5 h-5 text-indigo-600" /> Shipping Address
                </h2>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2"><InputField label="Street Address" name="address" placeholder="123 Main Street, Apt 4B" /></div>
                  <InputField label="City" name="city" placeholder="Bangalore" />
                  <InputField label="State" name="state" placeholder="Karnataka" />
                  <InputField label="PIN Code" name="pincode" placeholder="560001" />
                </div>
              </div>

              {/* Payment */}
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-slate-100">
                <h2 className="text-lg font-bold text-slate-900 mb-6 font-heading flex items-center gap-2">
                  <FiCreditCard className="w-5 h-5 text-indigo-600" /> Payment Method
                </h2>
                <div className="space-y-3">
                  {[
                    { value: 'cod', label: 'Cash on Delivery', desc: 'Pay when your order arrives' },
                    { value: 'upi', label: 'UPI Payment', desc: 'Google Pay, PhonePe, Paytm' },
                    { value: 'card', label: 'Credit / Debit Card', desc: 'Visa, Mastercard, RuPay' },
                  ].map((method) => (
                    <label key={method.value}
                      className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${form.paymentMethod === method.value ? 'border-indigo-500 bg-indigo-50/50' : 'border-slate-100 hover:border-slate-200'}`}>
                      <input type="radio" name="paymentMethod" value={method.value} checked={form.paymentMethod === method.value} onChange={handleChange}
                        className="w-4 h-4 text-indigo-600 accent-indigo-600" />
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{method.label}</p>
                        <p className="text-xs text-slate-500">{method.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Summary Side */}
            <div className="lg:col-span-5 xl:col-span-4 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 sticky top-24">
              <h2 className="text-xl font-bold text-slate-900 mb-6 font-heading tracking-tight">Order Summary</h2>
              <div className="space-y-3 mb-6 max-h-64 overflow-y-auto pr-1">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 py-2">
                    <div className="w-14 h-14 rounded-lg bg-slate-50 overflow-hidden shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover mix-blend-multiply" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-900 truncate">{item.name}</p>
                      <p className="text-xs text-slate-500">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-bold text-slate-900 shrink-0">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-slate-100 pt-4 space-y-3 text-sm text-slate-600 mb-6">
                <div className="flex justify-between"><span>Subtotal</span><span className="font-semibold text-slate-900">{formatPrice(cartOriginalTotal)}</span></div>
                {cartSavings > 0 && <div className="flex justify-between"><span>Discount</span><span className="font-semibold text-rose-500">− {formatPrice(cartSavings)}</span></div>}
                <div className="flex justify-between"><span>Shipping</span><span className="font-semibold text-emerald-500">{shippingFee === 0 ? 'FREE' : formatPrice(shippingFee)}</span></div>
              </div>
              <div className="border-t border-slate-100 pt-4 mb-6">
                <div className="flex justify-between items-end">
                  <span className="text-lg font-bold text-slate-900">Total</span>
                  <span className="text-2xl font-bold text-slate-900 tracking-tight">{formatPrice(grandTotal)}</span>
                </div>
              </div>
              <Button type="submit" size="xl" fullWidth loading={isSubmitting} className="mb-4 shadow-md shadow-indigo-600/20">
                {isSubmitting ? 'Placing Order...' : 'Place Order'}
              </Button>
              <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
                <FiShield className="w-4 h-4 text-emerald-500" /> Secure SSL Encrypted Checkout
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
