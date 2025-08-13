// Line Clamp Text Component
export const LineClampText = ({ 
  text, 
  maxLength = 120, 
  lines = 2,
  className = '' 
}) => {
  const truncatedText = text && text.length > maxLength 
    ? text.substring(0, maxLength) + '...' 
    : text || '';

  return (
    <p className={`leading-relaxed line-clamp-${lines} ${className}`}>
      {truncatedText}
      <style jsx>{`
        .line-clamp-${lines} {
          display: -webkit-box;
          -webkit-line-clamp: ${lines};
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </p>
  );
};