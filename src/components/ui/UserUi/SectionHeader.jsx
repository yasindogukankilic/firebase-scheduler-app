// Section Header Component
export const SectionHeader = ({ 
  title, 
  icon: IconComponent, 
  subtitle,
  action,
  className = '' 
}) => {
  return (
    <div className={`flex items-center justify-between mb-6 md:mb-8 ${className}`}>
      <div className="flex items-center space-x-3">
        {IconComponent && <IconComponent className="w-5 h-5 md:w-6 md:h-6 text-red-600" />}
        <div>
          <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white">
            {title}
          </h2>
          {subtitle && (
            <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
          )}
        </div>
      </div>
      {action && <div>{action}</div>}
    </div>
  );
};