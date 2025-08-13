// Badge Component
export const Badge = ({ 
  variant = 'default', 
  size = 'sm', 
  children, 
  className = '',
  ...props 
}) => {
  const baseClasses = 'inline-flex items-center font-medium rounded-lg';
  
  const variants = {
    default: 'bg-gray-600 text-white',
    primary: 'bg-red-600 text-white',
    secondary: 'bg-red-600/20 border border-red-600/30 text-red-400 backdrop-blur-sm',
    success: 'bg-green-600 text-white',
    category: 'bg-gray-700/50 text-gray-300 hover:bg-red-600/20 hover:text-red-400 transition-colors cursor-pointer'
  };
  
  const sizes = {
    xs: 'px-1.5 py-0.5 text-xs',
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1 text-sm'
  };
  
  return (
    <span
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
};