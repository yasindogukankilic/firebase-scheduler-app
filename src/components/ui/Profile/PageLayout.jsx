import React from 'react';

// Reusable Page Layout Component
const PageLayout = ({ 
  title, 
  description, 
  headerActions = [], 
  children, 
  className = '' 
}) => {
  return (
    <div className="w-full p-4 md:p-6 bg-black min-h-screen">
      {/* Header */}
      <div className="mb-6 md:mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-white mb-2">{title}</h1>
            <p className="text-gray-400">{description}</p>
          </div>
          
          {headerActions.length > 0 && (
            <div className="flex flex-col sm:flex-row gap-3 lg:gap-4">
              {headerActions.map((action, index) => (
                <div key={index}>
                  {action}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className={`space-y-6 md:space-y-8 ${className}`}>
        {children}
      </div>
    </div>
  );
};

// Content Section Component
const ContentSection = ({ children, className = '' }) => {
  return (
    <div className={`bg-[#1a1a1a] hover:bg-[#222222] transition-colors duration-200 rounded-2xl p-4 md:p-6 border border-gray-600 ${className}`}>
      {children}
    </div>
  );
};
 
// Export both components
export { PageLayout, ContentSection };
export default PageLayout;