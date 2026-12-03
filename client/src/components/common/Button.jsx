const variants = {
  primary: 'bg-primary-gradient text-white shadow-soft hover:shadow-lg transition-all hover:opacity-95',
  secondary: 'bg-light hover:bg-border text-secondary-dark transition-colors',
  outline: 'border border-border hover:border-primary text-secondary hover:text-primary transition-all',
  danger: 'bg-danger hover:bg-red-600 text-white shadow-sm transition-colors',
  ghost: 'text-gray-custom hover:text-primary hover:bg-primary-light transition-colors',
  dark: 'bg-secondary-dark hover:bg-secondary text-white shadow-soft transition-colors',
  warning: 'bg-accent hover:bg-orange-600 text-white shadow-soft transition-colors',
};

const sizes = {
  sm: 'px-4 py-2 text-xs font-medium',
  md: 'px-5 py-2.5 text-sm font-medium',
  lg: 'px-8 py-3.5 text-base font-semibold tracking-wide',
  xl: 'px-10 py-5 text-lg font-semibold tracking-wide',
};

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  loading = false,
  icon: Icon,
  iconPosition = 'left',
  fullWidth = false,
  ...props
}) => {
  return (
    <button
      className={`
        inline-flex items-center justify-center gap-2 rounded-xl
        transition-all duration-300 ease-in-out cursor-pointer outline-none
        active:scale-[0.97]
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.md}
        ${fullWidth ? 'w-full' : ''}
        ${disabled || loading ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}
        ${className}
      `}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {Icon && iconPosition === 'left' && !loading && <Icon className="w-5 h-5 shrink-0" strokeWidth={1.5} />}
      {children}
      {Icon && iconPosition === 'right' && !loading && <Icon className="w-5 h-5 shrink-0" strokeWidth={1.5} />}
    </button>
  );
};

export default Button;
