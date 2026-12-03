import { FaMobileAlt, FaTshirt, FaHome, FaSpa, FaFootballBall } from 'react-icons/fa';

export const categories = [
  {
    id: 1,
    name: "Home",
    icon: FaHome,
    image: "https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=300&h=200&fit=crop",
    productCount: 4,
    color: "from-amber-500 to-orange-500"
  },
  {
    id: 2,
    name: "Fashion",
    icon: FaTshirt,
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=300&h=200&fit=crop",
    productCount: 6,
    color: "from-pink-500 to-rose-500"
  },
  {
    id: 3,
    name: "Electronics",
    icon: FaMobileAlt,
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300&h=200&fit=crop",
    productCount: 6,
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: 4,
    name: "Beauty",
    icon: FaSpa,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&h=200&fit=crop",
    productCount: 4,
    color: "from-purple-500 to-fuchsia-500"
  },
  {
    id: 5,
    name: "Sports",
    icon: FaFootballBall,
    image: "https://images.unsplash.com/photo-1461896836934-bd45ba76a3e0?w=300&h=200&fit=crop",
    productCount: 4,
    color: "from-green-500 to-emerald-500"
  }
];
