import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowRight,
  FiClock,
  FiExternalLink,
  FiRefreshCw,
  FiShield,
} from 'react-icons/fi';
import { FaMobileAlt, FaTshirt, FaHome, FaSpa, FaFootballBall } from 'react-icons/fa';
import ProductGrid from '../components/products/ProductGrid';
import HeroCarousel from '../components/common/HeroCarousel';
import Newsletter from '../components/common/Newsletter';
import { useRecentlyViewed } from '../hooks/useRecentlyViewed';
import { fetchCategories, fetchProductById, fetchProducts } from '../services/productService';

const categoryIcon = (name) => {
  const value = name.toLowerCase();
  if (/electronic|mobile|computer|audio|camera/.test(value)) return FaMobileAlt;
  if (/fashion|clothing|apparel|footwear/.test(value)) return FaTshirt;
  if (/beauty|personal care|health/.test(value)) return FaSpa;
  if (/sport|fitness|outdoor/.test(value)) return FaFootballBall;
  return FaHome;
};

const benefits = [
  {
    icon: FiShield,
    title: 'One place to explore',
    description: 'Browse products from participating retailers.',
  },
  {
    icon: FiExternalLink,
    title: 'Retailer checkout',
    description: 'Purchases are completed on the retailer’s site.',
  },
  {
    icon: FiClock,
    title: 'Price snapshots',
    description: 'Check the retailer for current prices and stock.',
  },
  {
    icon: FiRefreshCw,
    title: 'Retailer policies',
    description: 'Shipping and returns are set by each seller.',
  },
];

const SectionHeading = ({ title, description, to, linkLabel = 'View all' }) => (
  <div className="mb-5 flex items-end justify-between gap-4 sm:mb-6">
    <div>
      <h2 className="border-l-[3px] border-primary pl-3 text-xl font-extrabold leading-tight tracking-tight text-slate-900 font-heading sm:text-2xl">
        {title}
      </h2>
      {description && <p className="mt-1 pl-4 text-xs text-slate-500 sm:text-sm">{description}</p>}
    </div>
    {to && (
      <Link
        to={to}
        className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-primary transition hover:text-primary-dark sm:text-sm"
      >
        {linkLabel} <FiArrowRight aria-hidden="true" />
      </Link>
    )}
  </div>
);

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [dealProducts, setDealProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [recentlyViewedProducts, setRecentlyViewedProducts] = useState([]);
  const [error, setError] = useState('');
  const { recentlyViewedIds } = useRecentlyViewed();

  useEffect(() => {
    const controller = new AbortController();
    Promise.all([
      fetchProducts({ limit: 5, sort: 'rating-count-desc' }, controller.signal),
      fetchProducts({ limit: 5, minDiscount: 20, sort: 'discount-desc' }, controller.signal),
      fetchCategories({ limit: 8 }, controller.signal),
      Promise.all(recentlyViewedIds.slice(0, 5).map((id) => fetchProductById(id, controller.signal))),
    ])
      .then(([featured, deals, categoryResult, recent]) => {
        setFeaturedProducts(featured.items);
        setDealProducts(deals.items);
        setCategories(categoryResult);
        setRecentlyViewedProducts(recent.filter(Boolean));
        setError('');
      })
      .catch((cause) => {
        if (cause.name !== 'AbortError') setError(cause.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [recentlyViewedIds]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <HeroCarousel />

      <section className="container-custom pb-8 sm:pb-10">
        <SectionHeading
          title="Shop by Category"
          description="Find something for every part of your day."
          to="/products"
          linkLabel="All categories"
        />
        {error && (
          <p role="alert" className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            Could not load the catalog: {error}
          </p>
        )}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-8">
          {categories.map((category) => {
            const Icon = categoryIcon(category.category);
            return (
              <Link
                key={category.category}
                to={`/products?category=${encodeURIComponent(category.category)}`}
                className="group flex min-h-28 flex-col items-center justify-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 px-3 py-4 text-center transition hover:-translate-y-1 hover:border-primary/20 hover:bg-white hover:shadow-md"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-primary shadow-sm transition group-hover:bg-primary group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-xs font-bold leading-tight text-slate-800">{category.category}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="container-custom py-6 sm:py-8">
        <SectionHeading
          title="Featured Deals"
          description="Discounted listings from marketplace retailers."
          to="/products?sort=discount-desc"
          linkLabel="View all deals"
        />
        <ProductGrid products={dealProducts} loading={loading} columns="home" />
      </section>

      <section className="container-custom py-6 sm:py-8">
        <SectionHeading
          title="Trending Picks"
          description="Popular products shoppers are exploring."
          to="/products?sort=rating-count-desc"
          linkLabel="Explore picks"
        />
        <ProductGrid products={featuredProducts} loading={loading} columns="home" />
      </section>

      <section className="container-custom py-6 sm:py-8">
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-primary/10 bg-[#fff8f4] sm:grid-cols-4">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className={`flex items-center gap-3 px-4 py-4 sm:px-5 ${
                index > 0 ? 'border-l border-primary/10' : ''
              } ${index > 1 ? 'border-t border-primary/10 sm:border-t-0' : ''}`}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-primary">
                <benefit.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-extrabold text-slate-900 sm:text-sm">{benefit.title}</span>
                <span className="mt-0.5 block text-[10px] leading-snug text-slate-600 sm:text-xs">{benefit.description}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      {recentlyViewedProducts.length > 0 && (
        <section className="container-custom py-6 sm:py-8">
          <SectionHeading
            title="Recently Viewed"
            description="Pick up where you left off."
            to="/products"
          />
          <ProductGrid products={recentlyViewedProducts} loading={false} columns="home" />
        </section>
      )}

      <p className="container-custom py-5 text-center text-xs text-slate-500">
        Prices and availability are catalog snapshots. Confirm current details with the retailer before purchasing.
      </p>

      <Newsletter />
    </div>
  );
};

export default Home;
