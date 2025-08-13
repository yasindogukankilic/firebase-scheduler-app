// Price Display Component
export const PriceDisplay = ({ 
  price, 
  originalPrice, 
  size = 'sm',
  className = '' 
}) => {
  const textSizes = {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  };

  return (
    <div className={`bg-black/80 backdrop-blur-md rounded-lg px-2 py-1 ${className}`}>
      {originalPrice && (
        <span className="text-gray-400 text-xs line-through mr-1">
          {originalPrice}
        </span>
      )}
      <span className={`text-white font-semibold ${textSizes[size]}`}>
        {price}
      </span>
    </div>
  );
};