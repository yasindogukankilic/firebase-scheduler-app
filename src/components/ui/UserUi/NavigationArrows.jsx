import { 
  ChevronLeft, 
  ChevronRight
} from 'lucide-react';

import { Button } from "./Button"


// Navigation Arrows Component
export const NavigationArrows = ({ 
  onPrev, 
  onNext, 
  canGoPrev = true, 
  canGoNext = true,
  className = '' 
}) => {
  return (
    <div className={`hidden md:flex items-center space-x-2 ${className}`}>
      <Button
        variant="secondary"
        size="icon"
        onClick={onPrev}
        disabled={!canGoPrev}
      >
        <ChevronLeft className="w-5 h-5" />
      </Button>
      <Button
        variant="secondary"
        size="icon"
        onClick={onNext}
        disabled={!canGoNext}
      >
        <ChevronRight className="w-5 h-5" />
      </Button>
    </div>
  );
};