// Meta Information Component
export const MetaInfo = ({ 
  items = [], 
  size = 'sm',
  className = '' 
}) => {
  const textSize = size === 'xs' ? 'text-xs' : 'text-sm';
  
  return (
    <div className={`flex items-center space-x-3 ${textSize} text-gray-400 ${className}`}>
      {items.map((item, index) => (
        <div key={index} className="flex items-center space-x-1">
          {item.icon && <item.icon className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />}
          {item.avatar && (
            <img
              src={item.avatar}
              alt={item.text}
              className="w-4 h-4 md:w-5 md:h-5 rounded-full object-cover"
            />
          )}
          <span 
            className={item.onClick ? 'hover:text-red-400 transition-colors cursor-pointer' : ''} 
            onClick={item.onClick}
          >
            {item.text}
          </span>
        </div>
      ))}
    </div>
  );
};