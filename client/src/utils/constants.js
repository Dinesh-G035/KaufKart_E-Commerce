export const APP_NAME = "KaufKart";

export const SORT_OPTIONS = [
  { label: "Relevance", value: "relevance" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Rating: High to Low", value: "rating-desc" },
  { label: "Discount: High to Low", value: "discount-desc" },
  { label: "Most Reviewed", value: "rating-count-desc" },
];

export const PRICE_RANGES = [
  { label: "Under ₹500", min: 0, max: 500 },
  { label: "₹500 - ₹1,000", min: 500, max: 1000 },
  { label: "₹1,000 - ₹5,000", min: 1000, max: 5000 },
  { label: "₹5,000 - ₹20,000", min: 5000, max: 20000 },
  { label: "₹20,000 - ₹50,000", min: 20000, max: 50000 },
  { label: "Above ₹50,000", min: 50000, max: Infinity },
];

export const RATING_FILTERS = [4, 3, 2, 1];

export const FOOTER_LINKS = {
  about: [
    { name: "About Us", path: "#" },
    { name: "Careers", path: "#" },
    { name: "Press", path: "#" },
    { name: "Corporate Info", path: "#" },
  ],
  help: [
    { name: "Payments", path: "#" },
    { name: "Shipping", path: "#" },
    { name: "FAQ", path: "#" },
    { name: "Returns", path: "#" },
  ],
  policy: [
    { name: "Return Policy", path: "#" },
    { name: "Terms of Use", path: "#" },
    { name: "Security", path: "#" },
    { name: "Privacy", path: "#" },
  ],
  social: [
    { name: "Facebook", path: "#" },
    { name: "Twitter", path: "#" },
    { name: "Instagram", path: "#" },
    { name: "YouTube", path: "#" },
  ],
};

export const HERO_BANNERS = [
  {
    id: 1,
    title: "Find your next favorite tech",
    subtitle: "Explore computers and everyday essentials from marketplace retailers.",
    cta: "Browse computers",
    category: "Computers",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80",
    bgColor: "bg-orange-50",
    badgeColor: "bg-orange-100 text-orange-800",
  },
  {
    id: 2,
    title: "Everyday style, new finds",
    subtitle: "Discover clothing listings from external marketplaces in one catalog.",
    cta: "Explore clothing",
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&q=80",
    bgColor: "bg-rose-50",
    badgeColor: "bg-rose-100 text-rose-700",
  },
  {
    id: 3,
    title: "Make yourself at home",
    subtitle: "Explore furniture and home finds, then check details with the retailer.",
    cta: "Explore furniture",
    category: "Furniture",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",
    bgColor: "bg-slate-100",
    badgeColor: "bg-slate-200 text-slate-800",
  },
];
