import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiArrowRight, FiTruck, FiShield, FiRefreshCw, FiHeadphones } from 'react-icons/fi';
// import { FaStar } from 'react-icons/fa';
import ProductGrid from '../components/product/ProductGrid';
import Button from '../components/common/Button';
import HeroCarousel from '../components/home/HeroCarousel';
import Newsletter from '../components/home/Newsletter';
import { useRecentlyViewed } from '../hooks/useRecentlyViewed';
import { products } from '../data/products';
import { categories } from '../data/categories';

const Home = () => {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { recentlyViewedIds } = useRecentlyViewed();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const featuredProducts = products.slice(0, 5);
  const dealProducts = products.filter((p) => p.discount >= 60).slice(0, 5);
  const recentlyViewedProducts = recentlyViewedIds.map(id => products.find(p => p.id === id)).filter(Boolean);

  const features = [
    { icon: FiTruck, title: 'Free Delivery', desc: 'On orders above ₹499' },
    { icon: FiShield, title: 'Secure Payment', desc: '256-bit encryption' },
    { icon: FiRefreshCw, title: 'Easy Returns', desc: '14-day policy' },
    { icon: FiHeadphones, title: 'Premium Support', desc: '24/7 dedicated' },
  ];

  return (
    <div className="bg-slate-50 min-h-screen overflow-x-hidden">
      {/* ========== HERO CAROUSEL ========== */}
      <HeroCarousel />

      {/* ========== CATEGORIES (Minimal Icons) ========== */}
      <section className="bg-white py-12 md:py-16">
        <div className="container-custom">
          <div className="mb-8 text-center sm:text-left">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 font-heading">
              Shop by Category
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Curated selections for your lifestyle
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 md:grid-cols-4 lg:grid-cols-5">
            {categories.map((cat) => (
              <Link key={cat.id}
                to={`/products?category=${cat.name}`}
                className="group flex flex-col items-center text-center">

                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full flex items-center justify-center bg-slate-100 text-slate-600 group-hover:bg-indigo-600 group-hover:text-white transition">
                  <cat.icon className="w-6 h-6 sm:w-8 sm:h-8" />
                </div>

                <p className="mt-3 font-semibold text-sm sm:text-base">{cat.name}</p>
                <p className="text-xs text-slate-500">{cat.productCount} items</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========== DEALS OF THE DAY ========== */}
      <section className="border-y border-slate-200 bg-white py-12 md:py-16">
        <div className="container-custom">

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8">
            <div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold flex items-center gap-2">
                <span className="w-2 h-2 bg-rose-500 rounded-full animate-pulse"></span>
                Flash Sale
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Limited quantities available
              </p>
            </div>

            <Link to="/products" className="text-sm text-indigo-600 font-semibold hidden sm:flex items-center gap-2">
              View All <FiArrowRight />
            </Link>
          </div>

          <ProductGrid products={dealProducts} loading={false} />

        </div>
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className="container-custom">
          <div className="mb-7 flex flex-col gap-4 sm:mb-9 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">Just landed</p>
              <h2 className="text-2xl font-bold leading-snug tracking-tight text-slate-900 font-heading sm:text-3xl">
                New Arrivals
              </h2>
            </div>
          </div>

          <ProductGrid products={featuredProducts} loading={loading} />

          <div className="mt-8 flex justify-center sm:mt-10 md:mt-12">
            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate('/products')}
              className="w-full rounded-xl sm:w-auto"
            >
              View All Arrivals
            </Button>
          </div>
        </div>
      </section>

      {/* ========== RECENTLY VIEWED ========== */}
      {recentlyViewedProducts.length > 0 && (
        <section className="container-custom py-12 md:py-16">
          <div className="mb-8">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 font-heading">
              Recently Viewed
            </h2>
            <p className="text-sm text-slate-500 mt-2">Pick up where you left off</p>
          </div>
          <ProductGrid products={recentlyViewedProducts} loading={false} />
        </section>
      )}

      {/* ========== NEWSLETTER ========== */}
      <Newsletter />
      <section className="bg-slate-900 py-10 text-white md:py-12">
        <div className="container-custom">

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 
                    gap-8 sm:gap-10 lg:gap-6 
                    divide-y sm:divide-y-0 sm:divide-x divide-slate-800">

            {features.map((f, i) => (
              <div
                key={i}
                className={`flex flex-col items-center text-center pb-5
                      ${i !== 0 ? 'pt-1 sm:pt-0' : ''}`}
              >

                {/* Icon */}
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-slate-800 
                          flex items-center justify-center mb-4 sm:mb-5 
                          text-indigo-400">
                  <f.icon className="w-5 h-5 sm:w-6 sm:h-6 stroke-[1.5]" />
                </div>

                {/* Title */}
                <h3 className="text-sm sm:text-base md:text-lg font-semibold tracking-wide mb-2 ">
                  {f.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xs">
                  {f.desc}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
