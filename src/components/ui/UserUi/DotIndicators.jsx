// Dot Indicators Component
export const DotIndicators = ({ 
  total, 
  current, 
  onDotClick,
  className = '' 
}) => {
  return (
    <div className={`flex items-center justify-center space-x-2 mt-6 md:hidden ${className}`}>
      {Array.from({ length: total }, (_, index) => (
        <button
          key={index}
          onClick={() => onDotClick(index)}
          className={`w-2 h-2 rounded-full transition-all duration-300 ${
            current === index
              ? 'bg-red-600 w-6'
              : 'bg-gray-600 hover:bg-gray-500'
          }`}
        />
      ))}
    </div>
  );
};