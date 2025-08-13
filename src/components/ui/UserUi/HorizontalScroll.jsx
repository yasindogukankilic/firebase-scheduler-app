import React from "react";
// Horizontal Scroll Container
export const HorizontalScroll = React.forwardRef(({ 
  children, 
  className = '',
  gap = 'gap-4',
  ...props 
}, ref) => {
  return (
    <>
      <div
        ref={ref}
        className={`flex overflow-x-auto scrollbar-hide snap-x snap-mandatory scroll-smooth ${gap} pb-4 ${className}`}
        {...props}
      >
        {children}
      </div>
      
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </>
  );
});