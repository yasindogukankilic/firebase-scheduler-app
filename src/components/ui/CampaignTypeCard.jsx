
import React from "react";

const CampaignTypeCard = ({ 
  title, 
  description, 
  icon, 
  isSelected, 
  onClick 
}) => {
  return (
    <div
      onClick={onClick}
      className={`
        cursor-pointer 
        transition-all 
        duration-200 
        rounded-xl 
        p-6 
        flex 
        flex-col 
        overflow-hidden
        relative
        ${isSelected 
          ? "bg-gradient-to-br from-red-900/80 to-black border-2 border-red-600 shadow-lg shadow-red-600/20" 
          : "bg-black/80 hover:bg-black border border-red-900/30"}
      `}
    >
      {/* Border gradient effect on hover */}
      <div className={`
        absolute inset-0 opacity-0 
        ${isSelected ? "opacity-20" : "group-hover:opacity-10"} 
        bg-gradient-to-r from-red-500 via-orange-400 to-red-600 
        transition-opacity duration-300
      `} />
      
      {/* Content container */}
      <div className="flex items-start gap-4 z-10">
        {/* Icon area */}
        {icon && (
          <div className={`
            p-3 rounded-lg
            ${isSelected 
              ? "bg-red-600 text-white" 
              : "bg-black/60 text-red-400 border border-red-800/30"}
          `}>
            {icon}
          </div>
        )}
        
        {/* Text content */}
        <div className="flex-1">
          <h3 className={`
            font-semibold text-lg mb-2
            ${isSelected ? "text-white" : "text-red-50"}
          `}>
            {title}
          </h3>
          <p className={`
            text-sm
            ${isSelected ? "text-red-100" : "text-red-200/70"}
          `}>
            {description}
          </p>
        </div>
        
        {/* Selection indicator */}
        {isSelected && (
          <div className="absolute top-4 right-4 h-2 w-2 rounded-full bg-red-500 animate-pulse" />
        )}
      </div>
    </div>
  );
};

export default CampaignTypeCard;