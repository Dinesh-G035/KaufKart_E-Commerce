const Badge = ({ children, variant = 'discount', className = '' }) => {
  const variantStyles = {
    discount: 'bg-green-600 text-white',
    tag: 'bg-primary-light text-primary',
    new: 'bg-secondary text-white',
    hot: 'bg-accent text-white',
    info: 'bg-gray-100 text-gray-700',
  };

  return (
    <span
      className={`
        inline-flex items-center px-2 py-0.5 text-xs font-semibold rounded-md
        ${variantStyles[variant] || variantStyles.tag}
        ${className}
      `}
    >
      {children}
    </span>
  );
};

export default Badge;
