import { useState } from 'react';

const ProductImage = ({ src, alt, className = '', loading = 'lazy' }) => {
  const [failedSource, setFailedSource] = useState(null);
  const failed = !src || failedSource === src;

  return failed ? (
    <div
      role="img"
      aria-label={alt}
      className={`flex items-center justify-center bg-slate-100 text-sm font-medium text-slate-400 ${className}`}
    >
      Image unavailable
    </div>
  ) : (
    <img
      src={src}
      alt={alt}
      loading={loading}
      className={className}
      onError={() => setFailedSource(src)}
    />
  );
};

export default ProductImage;
