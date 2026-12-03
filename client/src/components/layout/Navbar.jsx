import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiSearch, FiShoppingBag, FiUser, FiMenu, FiX, FiLogOut, FiHeart } from 'react-icons/fi';
import { useCartContext } from '../../context/CartContext';
import { useAuthContext } from '../../context/AuthContext';
import { useWishlistContext } from '../../context/WishlistContext';
import { APP_NAME } from '../../utils/constants';
import SearchDropdown from '../common/SearchDropdown';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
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
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) setIsUserMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isHome = location.pathname === '/';

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 shadow-sm' : 'bg-white'
      } border-b border-slate-200/80`}
    >
      <div className="container-custom">
        <div className="flex h-[72px] items-center justify-between">

          {/* Logo */}
          <Link to="/" aria-label={`${APP_NAME} home`} className="group flex shrink-0 items-center gap-2">
            <div className="h-10 w-10 overflow-hidden rounded-lg border border-slate-100 bg-white transition-transform duration-300 group-hover:scale-105">
              <img src="/kaufkart-mark.png" alt="" className="h-full w-full object-contain" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-[#0B2947] sm:text-2xl">
              {APP_NAME.slice(0, 4)}<span className="text-[#F45112]">{APP_NAME.slice(4)}</span>
            </span>
          </Link>

          {/* Desktop Links (Center) */}
          <nav className="hidden lg:flex items-center gap-9 mx-8">
            <Link to="/" className={`text-sm font-medium transition-colors hover:text-indigo-600 ${isHome ? 'text-indigo-600' : 'text-slate-600'}`}>
              Home
            </Link>
            <Link to="/products" className={`text-sm font-medium transition-colors hover:text-indigo-600 ${location.pathname.includes('/products') ? 'text-indigo-600' : 'text-slate-600'}`}>
              Shop All
            </Link>
            <Link to="/cart" className={`flex text-sm font-medium transition-colors hover:text-indigo-600 ${location.pathname.includes('/cart') ? 'text-indigo-600' : 'text-slate-600'}`}>
              Cart
            </Link>
          </nav>

          {/* Desktop Actions (Right) */}
          <div className="hidden md:flex items-center gap-2">

            {/* Search Toggle */}
            <div className="relative">
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 text-slate-600 hover:text-indigo-600 transition-colors rounded-full hover:bg-slate-50 cursor-pointer"
                aria-label="Search"
              >
                {isSearchOpen ? <FiX className="w-5 h-5" strokeWidth={1.5} /> : <FiSearch className="w-5 h-5" strokeWidth={1.5} />}
              </button>

              {isSearchOpen && (
                <div className="absolute right-0 top-full mt-2 w-[420px]">
                  <SearchDropdown onClose={() => setIsSearchOpen(false)} />
                </div>
              )}
            </div>

            {/* Wishlist Icon */}
            <Link to="/wishlist" className="relative p-2 text-slate-600 hover:text-rose-500 transition-colors group">
              <FiHeart className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} />
              {wishlistCount > 0 && (
                <span className="absolute max-h-5 min-w-[20px] top-0 -right-1 bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 flex items-center justify-center rounded-full shadow-sm ring-2 ring-white">
                  {wishlistCount > 99 ? '99+' : wishlistCount}
                </span>
              )}
            </Link>

            {/* User Profile */}
            <div className="relative" ref={userMenuRef}>
              {isAuthenticated ? (
                <div>
                  <button onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center gap-2 focus:outline-none p-2 hover:bg-slate-50 rounded-full transition-colors cursor-pointer">
                    <FiUser className="w-5 h-5 text-slate-600" strokeWidth={1.5} />
                  </button>

                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl border border-slate-100 py-2 animate-slideDown z-50">
                      <div className="px-5 py-3 border-b border-slate-100">
                        <p className="text-sm font-semibold text-slate-900 truncate">{user.name}</p>
                        <p className="text-xs text-slate-500 truncate">{user.email}</p>
                      </div>
                      <Link to="/profile" onClick={() => setIsUserMenuOpen(false)}
                        className="block px-5 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-colors">
                        My Profile
                      </Link>
                      <Link to="/wishlist" onClick={() => setIsUserMenuOpen(false)}
                        className="block px-5 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-colors">
                        My Wishlist
                      </Link>
                      <Link to="/cart" onClick={() => setIsUserMenuOpen(false)}
                        className="block px-5 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-colors">
                        My Orders
                      </Link>
                      <button onClick={() => { logout(); setIsUserMenuOpen(false); }}
                        className="w-full text-left px-5 py-2.5 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 transition-colors cursor-pointer">
                        <FiLogOut className="w-4 h-4" /> Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link to="/auth" className="p-2 text-slate-600 hover:text-indigo-600 transition-colors">
                  <FiUser className="w-5 h-5" strokeWidth={1.5} />
                </Link>
              )}
            </div>

            {/* Cart Icon */}
            <Link to="/cart" className="relative p-2 text-slate-600 hover:text-indigo-600 transition-colors group">
              <FiShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute max-h-5 min-w-[20px] top-0 -right-1 bg-indigo-600 text-white text-[10px] font-bold px-1.5 py-0.5 flex items-center justify-center rounded-full shadow-sm ring-2 ring-white">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Menu & Cart */}
          <div className="flex items-center gap-2 md:hidden">
            <Link to="/wishlist" className="relative p-2 text-slate-600">
              <FiHeart className="w-6 h-6" strokeWidth={1.5} />
              {wishlistCount > 0 && (
                <span className="absolute max-h-5 min-w-[20px] top-0 -right-0 bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 flex items-center justify-center rounded-full ring-2 ring-white">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <Link to="/cart" className="relative p-2 text-slate-600">
              <FiShoppingBag className="w-6 h-6" strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute max-h-5 min-w-[20px] top-0 -right-0 bg-indigo-600 text-white text-[10px] font-bold px-1.5 py-0.5 flex items-center justify-center rounded-full ring-2 ring-white">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-600 focus:outline-none"
            >
              {isMobileMenuOpen ? <FiX className="w-6 h-6" strokeWidth={1.5} /> : <FiMenu className="w-6 h-6" strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-6 pt-2 border-t border-slate-100 animate-slideDown">
            {/* Mobile Search */}
            <div className="mb-4 px-2">
              <SearchDropdown onClose={() => setIsMobileMenuOpen(false)} isMobile />
            </div>
            <div className="space-y-1">
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 rounded-xl text-base font-medium text-slate-700 hover:text-indigo-600 hover:bg-slate-50">Home</Link>
              <Link to="/products" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 rounded-xl text-base font-medium text-slate-700 hover:text-indigo-600 hover:bg-slate-50">Shop All</Link>
              <Link to="/wishlist" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 rounded-xl text-base font-medium text-slate-700 hover:text-indigo-600 hover:bg-slate-50">Wishlist</Link>
              <Link to="/products?category=Clothing" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 rounded-xl text-base font-medium text-slate-700 hover:text-indigo-600 hover:bg-slate-50">Apparel</Link>
              <Link to="/products?category=Mobiles%20%26%20Accessories" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 rounded-xl text-base font-medium text-slate-700 hover:text-indigo-600 hover:bg-slate-50">Mobiles</Link>
              <div className="border-t border-slate-100 my-2"></div>
              {isAuthenticated ? (
                <>
                  <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 rounded-xl text-base font-medium text-slate-700 hover:text-indigo-600 hover:bg-slate-50">My Profile</Link>
                  <button onClick={() => { logout(); setIsMobileMenuOpen(false); }}
                    className="w-full text-left px-4 py-3 rounded-xl text-base font-medium text-red-600 hover:bg-red-50">
                    Sign out ({user.name})
                  </button>
                </>
              ) : (
                <Link to="/auth" onClick={() => setIsMobileMenuOpen(false)} className="block px-4 py-3 rounded-xl text-base font-medium text-indigo-600 hover:bg-indigo-50">Sign In / Register</Link>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
