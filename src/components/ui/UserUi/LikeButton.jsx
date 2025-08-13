import { Button } from "./Button"

import { 
  Heart
} from 'lucide-react';

// Like Button Component
export const LikeButton = ({ 
  isLiked, 
  onToggle, 
  size = 'md',
  className = ''
}) => {
  const sizes = {
    sm: 'p-1.5',
    md: 'p-2',
    lg: 'p-3'
  };
  
  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  return (
    <Button
      variant="icon"
      className={`${sizes[size]} ${
        isLiked
          ? 'bg-red-600/80 text-white shadow-lg shadow-red-600/25 scale-110'
          : ''
      } ${className}`}
      onClick={onToggle}
    >
      <Heart className={`${iconSizes[size]} transition-all duration-300 ${
        isLiked ? 'fill-current scale-110' : ''
      }`} />
    </Button>
  );
};
