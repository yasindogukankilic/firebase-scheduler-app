// SidebarLogo.jsx
import React, { useState } from 'react';

const SidebarLogo = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="p-6 mb-4">
      <span 
        className="text-xl font-bold text-[#133E87] tracking-wide cursor-pointer inline-block transition-all duration-300 ease-out hover:text-[#608BC1] hover:tracking-wider hover:scale-105"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        OrganizasyonApp
        <div 
          className={`h-0.5 bg-gradient-to-r from-[#133E87] to-[#608BC1] transition-all duration-300 ease-out ${
            isHovered ? 'w-full opacity-100' : 'w-0 opacity-0'
          }`}
        />
      </span>
    </div>
  );
};

export default SidebarLogo;