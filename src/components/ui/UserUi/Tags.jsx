import { Badge } from "./Badge.jsx"

export const Tags = ({ 
  tags = [], 
  maxVisible = 3, 
  onTagClick,
  className = '' 
}) => {
  const visibleTags = tags.slice(0, maxVisible);
  const remainingCount = tags.length - maxVisible;

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {visibleTags.map((tag, index) => (
        <Badge
          key={index}
          variant="category"
          onClick={() => onTagClick?.(tag)}
        >
          #{tag}
        </Badge>
      ))}
      {remainingCount > 0 && (
        <span className="text-gray-400 text-xs px-2 py-1">
          +{remainingCount}
        </span>
      )}
    </div>
  );
};