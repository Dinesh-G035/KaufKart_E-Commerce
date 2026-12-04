import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiShoppingBag, FiUser, FiMenu, FiX, FiLogOut, FiHeart } from 'react-icons/fi';
import { useCartContext } from '../../context/CartContext';
import { useAuthContext } from '../../context/AuthContext';
import { useWishlistContext } from '../../context/WishlistContext';
import { APP_NAME } from '../../utils/constants';
import SearchDropdown from '../common/SearchDropdown';

const CATEGORY_LINKS = [
  'Computers',
  'Mobiles & Accessories',
  'Clothing',
  'Home Decor & Festive Needs',
  'Beauty and Personal Care',
  'Footwear',
  'Watches',
  'Jewellery',
];

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { cartCount } = useCartContext();
  const { user, isAuthenticated, logout } = useAuthContext();
  const { wishlistCount } = useWishlistContext();
  const userMenuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) setIsUserMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isHome = location.pathname === '/';

  return (
    <>
      <div className="bg-slate-900 px-4 py-1.5 text-center text-[10px] font-semibold tracking-wide text-white sm:py-2 sm:text-xs">
        <span className="text-white/70">Marketplace discovery</span>
        <span className="mx-2 text-primary">/</span>
        Compare listings from external retailers
      </div>
      <header
        className={`sticky top-0 z-50 border-b border-slate-200/80 transition-all duration-300 ${
          scrolled ? 'bg-white/95 shadow-[0_8px_30px_rgba(11,41,71,0.08)] backdrop-blur-xl' : 'bg-white'
        }`}
      >
        <div className="container-custom">
          <div className="flex min-h-[68px] items-center justify-between gap-3 py-2">
            <Link to="/" aria-label={`${APP_NAME} home`} className="group flex shrink-0 items-center gap-2">
              <span className="h-9 w-9 overflow-hidden rounded-lg bg-white sm:h-10 sm:w-10">
                <img src="/kaufkart-mark.png" alt="" className="h-full w-full object-contain" />
              </span>
              <span className="text-xl font-extrabold tracking-tight text-[#0B2947] sm:text-2xl">
                {APP_NAME.slice(0, 4)}<span className="text-[#F45112]">{APP_NAME.slice(4)}</span>
              </span>
            </Link>

            <div className="hidden min-w-0 flex-1 md:block md:px-3 lg:px-8">
              <SearchDropdown isHeader />
            </div>

            <div className="hidden shrink-0 items-center gap-1 md:flex">
              <div className="relative" ref={userMenuRef}>
                {isAuthenticated ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setIsUserMenuOpen((open) => !open)}
                      aria-expanded={isUserMenuOpen}
                      className="flex items-center gap-2 rounded-xl px-2 py-2 text-slate-700 transition hover:bg-slate-50"
                    >
                      <FiUser className="h-5 w-5" />
                      <span className="hidden text-left leading-tight lg:block">
                        <span className="block text-[10px] text-slate-500">Welcome</span>
                        <span className="block max-w-24 truncate text-xs font-bold">{user.name}</span>
                      </span>
                    </button>
                    {isUserMenuOpen && (
                      <div className="absolute right-0 z-50 mt-2 w-52 animate-slideDown rounded-2xl border border-slate-100 bg-white py-2 shadow-xl">
                        <div className="border-b border-slate-100 px-5 py-3">
                          <p className="truncate text-sm font-semibold text-slate-900">{user.name}</p>
                          <p className="truncate text-xs text-slate-500">{user.email}</p>
                        </div>
                        <Link to="/profile" onClick={() => setIsUserMenuOpen(false)} className="block px-5 py-2.5 text-sm text-slate-700 hover:bg-slate-50">
                          My Profile
                        </Link>
                        <Link to="/wishlist" onClick={() => setIsUserMenuOpen(false)} className="block px-5 py-2.5 text-sm text-slate-700 hover:bg-slate-50">
                          My Wishlist
                        </Link>
                        <Link to="/cart" onClick={() => setIsUserMenuOpen(false)} className="block px-5 py-2.5 text-sm text-slate-700 hover:bg-slate-50">
                          My Cart
                        </Link>
                        <button
                          type="button"
                          onClick={() => { logout(); setIsUserMenuOpen(false); }}
                          className="flex w-full items-center gap-2 px-5 py-2.5 text-left text-sm text-red-600 hover:bg-red-50"
                        >
                          <FiLogOut className="h-4 w-4" /> Sign Out
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <Link to="/auth" className="flex items-center gap-2 rounded-xl px-2 py-2 text-slate-700 transition hover:bg-slate-50">
                    <FiUser className="h-5 w-5" />
                    <span className="hidden text-xs font-semibold lg:block">Sign in</span>
                  </Link>
                )}
              </div>

              <Link to="/wishlist" aria-label="Wishlist" className="relative rounded-xl p-2 text-slate-700 transition hover:bg-rose-50 hover:text-rose-500">
                <FiHeart className="h-5 w-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-bold text-white">
                    {wishlistCount > 99 ? '99+' : wishlistCount}
                  </span>
                )}
                <span className="sr-only">Wishlist</span>
              </Link>

              <Link to="/cart" aria-label={`Cart, ${cartCount} items`} className="relative rounded-xl p-2 text-slate-700 transition hover:bg-orange-50 hover:text-primary">
                <FiShoppingBag className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-bold text-white">
                    {cartCount > 99 ? '99+' : cartCount}
                  </span>
                )}
                <span className="sr-only">Cart</span>
              </Link>
            </div>

            <div className="flex shrink-0 items-center gap-1 md:hidden">
              <Link to="/wishlist" aria-label={`Wishlist, ${wishlistCount} items`} className="relative rounded-xl p-2 text-slate-700">
                <FiHeart className="h-5 w-5" />
                {wishlistCount > 0 && <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-bold text-white">{wishlistCount}</span>}
              </Link>
              <Link to="/cart" aria-label={`Cart, ${cartCount} items`} className="relative rounded-xl p-2 text-slate-700">
                <FiShoppingBag className="h-5 w-5" />
                {cartCount > 0 && <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-bold text-white">{cartCount}</span>}
              </Link>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen((open) => !open)}
                aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMobileMenuOpen}
                className="rounded-xl p-2 text-slate-700"
              >
                {isMobileMenuOpen ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <nav aria-label="Product categories" className="scrollbar-hide hidden items-center gap-6 overflow-x-auto border-t border-slate-100 py-2.5 md:flex">
            <Link to="/products" className={`shrink-0 text-xs font-bold transition hover:text-primary ${location.pathname === '/products' && !location.search ? 'text-primary' : 'text-slate-700'}`}>
              All Categories
            </Link>
            {CATEGORY_LINKS.map((category) => (
              <Link
                key={category}
                to={`/products?category=${encodeURIComponent(category)}`}
                className="shrink-0 text-xs font-medium text-slate-600 transition hover:text-primary"
              >
                {category}
              </Link>
            ))}
            <Link to="/products?sort=discount-desc" className="shrink-0 text-xs font-bold text-primary transition hover:text-primary-dark">
              Deals
            </Link>
          </nav>

          {isMobileMenuOpen && (
            <div className="animate-slideDown border-t border-slate-100 pb-4 pt-3 md:hidden">
              <div className="mb-3 px-1">
                <SearchDropdown onClose={() => setIsMobileMenuOpen(false)} isMobile />
              </div>
              <div className="grid grid-cols-2 gap-1">
                <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className={`rounded-lg px-3 py-2.5 text-sm font-semibold ${isHome ? 'bg-primary-light text-primary' : 'text-slate-700 hover:bg-slate-50'}`}>
                  Home
                </Link>
                <Link to="/products" onClick={() => setIsMobileMenuOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  All products
                </Link>
                <Link to="/wishlist" onClick={() => setIsMobileMenuOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  Wishlist
                </Link>
                {CATEGORY_LINKS.slice(0, 6).map((category) => (
                  <Link
                    key={category}
                    to={`/products?category=${encodeURIComponent(category)}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm text-slate-700 hover:bg-slate-50"
                  >
                    {category}
                  </Link>
                ))}
              </div>
              <div className="mt-2 border-t border-slate-100 pt-2">
                {isAuthenticated ? (
                  <div className="flex items-center justify-between px-3 py-2">
                    <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-semibold text-slate-700">
                      {user.name}
                    </Link>
                    <button type="button" onClick={() => { logout(); setIsMobileMenuOpen(false); }} className="text-sm font-semibold text-red-600">
                      Sign out
                    </button>
                  </div>
                ) : (
                  <Link to="/auth" onClick={() => setIsMobileMenuOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm font-bold text-primary hover:bg-primary-light">
                    Sign in / Register
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Navbar;
