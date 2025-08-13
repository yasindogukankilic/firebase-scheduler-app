
export const Card = ({ 
  children, 
  hover = true, 
  className = '',
  onClick,
  ...props 
}) => {
  const baseClasses = 'bg-[#1a1a1a] rounded-xl border border-gray-700/50 overflow-hidden';
  const hoverClasses = hover ? 'hover:border-red-600/30 hover:bg-[#1f1f1f] transition-all duration-300 group' : '';
  const clickableClasses = onClick ? 'cursor-pointer' : '';
  
  return (
    <div
      className={`${baseClasses} ${hoverClasses} ${clickableClasses} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
};

