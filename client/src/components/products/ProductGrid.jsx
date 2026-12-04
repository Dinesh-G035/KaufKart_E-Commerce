import ProductCard from './ProductCard';
import SkeletonCard from '../common/SkeletonCard';
import EmptyState from '../common/EmptyState';
import { FiSearch } from 'react-icons/fi';

const ProductGrid = ({ products, loading, emptyMessage = 'No products found', columns = 'default' }) => {
  const gridColumns = columns === 'home'
    ? 'grid-cols-2 gap-x-3 gap-y-5 sm:gap-5 md:grid-cols-3 lg:grid-cols-5'
    : 'grid-cols-2 gap-x-3 gap-y-6 sm:gap-5 md:grid-cols-3 lg:grid-cols-4';

  if (loading) {
    return (
      <div className={`grid ${gridColumns}`}>
        {Array.from({ length: 20 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <EmptyState
        icon={FiSearch}
        title="No products found"
        message={emptyMessage}
      />
    );
  }

  return (
    <div className={`grid ${gridColumns}`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
