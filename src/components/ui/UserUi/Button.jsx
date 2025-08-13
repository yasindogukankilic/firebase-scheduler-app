// Button Component
export const Button = ({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  className = '', 
  disabled = false,
  onClick,
  ...props 
}) => {
  const baseClasses = 'font-semibold transition-all duration-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600/50';
  
  const variants = {
    primary: 'bg-red-600 hover:bg-red-700 text-white shadow-lg hover:shadow-red-600/25 hover:scale-105',
    secondary: 'bg-[#1a1a1a] hover:bg-[#2a2a2a] text-gray-300 hover:text-white border border-gray-700/50',
    ghost: 'bg-transparent hover:bg-red-600/10 text-red-600 hover:text-red-400',
    icon: 'bg-black/60 backdrop-blur-md hover:bg-black/80 text-gray-300 hover:text-white border border-white/10'
  };
  
  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm md:px-6 md:py-3 md:text-base',
    lg: 'px-6 py-3 text-base md:px-8 md:py-4 md:text-lg',
    icon: 'p-2 md:p-3'
  };
  
  const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed hover:scale-100' : '';
  
  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${disabledClasses} ${className}`}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

