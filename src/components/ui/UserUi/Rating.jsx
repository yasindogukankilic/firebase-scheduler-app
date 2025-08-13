// Rating Stars Component
import { Star } from "lucide-react"
export const Rating = ({ 
  rating, 
  reviewCount, 
  size = 'sm', 
  showValue = true,
  className = ''
}) => {
  const renderStars = () => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`${size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'} ${
          i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-600'
        }`}
      />
    ));
  };

  return (
    <div className={`flex items-center space-x-1 md:space-x-2 ${className}`}>
      <div className="flex items-center space-x-1">
        {renderStars()}
      </div>
      {showValue && (
        <>
          <span className="text-white font-semibold text-sm">
            {rating}
          </span>
          {reviewCount && (
            <span className="text-gray-400 text-xs">
              ({reviewCount})
            </span>
          )}
        </>
      )}
    </div>
  );
};