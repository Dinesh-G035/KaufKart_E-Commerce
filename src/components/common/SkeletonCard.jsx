const SkeletonCard = () => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 animate-pulse">
      {/* Image placeholder */}
      <div className="w-full aspect-square bg-gray-100 skeleton-shimmer relative">
        {/* Badge skeleton */}
        <div className="absolute top-4 left-4 h-5 w-16 bg-gray-200 rounded-full skeleton-shimmer" />
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        {/* Brand */}
        <div className="h-3 bg-gray-100 rounded-full skeleton-shimmer w-20" />

        {/* Title */}
        <div className="space-y-2">
          <div className="h-4 bg-gray-100 rounded-full skeleton-shimmer w-4/5" />
          <div className="h-4 bg-gray-100 rounded-full skeleton-shimmer w-3/5" />
        </div>

        {/* Rating row */}
        <div className="flex items-center gap-2 pt-1">
          <div className="h-4 w-4 bg-gray-100 rounded skeleton-shimmer" />
          <div className="h-3 bg-gray-100 rounded-full skeleton-shimmer w-8" />
          <div className="h-1 w-1 bg-gray-200 rounded-full" />
          <div className="h-3 bg-gray-100 rounded-full skeleton-shimmer w-16" />
        </div>

        {/* Price and button row */}
        <div className="flex items-end justify-between pt-2">
          <div className="space-y-1.5">
            <div className="h-3 bg-gray-100 rounded-full skeleton-shimmer w-14" />
            <div className="h-6 bg-gray-100 rounded-full skeleton-shimmer w-20" />
          </div>
          <div className="h-11 w-11 bg-gray-100 rounded-xl skeleton-shimmer" />
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;
