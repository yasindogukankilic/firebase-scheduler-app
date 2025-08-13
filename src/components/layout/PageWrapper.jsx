// PageWrapper.jsx
import React from 'react';

const PageWrapper = ({ title, children, actions = null }) => {
  return (
    <div className="p-5 md:p-8 text-[#133E87] bg-[#F3F3E0] min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <h1 className="text-2xl font-semibold mb-4 md:mb-0 text-[#133E87] relative">
          {title}
          <div className="absolute -bottom-1 left-0 w-8 h-0.5 bg-gradient-to-r from-[#133E87] to-[#608BC1] rounded-full" />
        </h1>
        {actions && (
          <div className="transition-all duration-300 ease-out hover:scale-105">
            {actions}
          </div>
        )}
      </div>
      <div className="transition-all duration-300 ease-out">
        {children}
      </div>
    </div>
  );
};

export default PageWrapper;