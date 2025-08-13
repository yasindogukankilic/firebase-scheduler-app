// SidebarNavItem.jsx
import { NavLink } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useState } from 'react';

const SidebarNavItem = ({ item, index, onClick }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <NavLink
      to={item.path}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={({ isActive }) =>
        `relative flex items-center py-3 px-4 rounded-xl mb-2 transition-all duration-300 ease-out transform hover:translate-x-1 ${
          isActive
            ? 'text-white bg-[#133E87] shadow-lg border border-[#608BC1]'
            : 'text-[#133E87] hover:text-[#133E87] border border-transparent'
        }`
      }
    >
      {/* Icon Background Circle */}
      <div className={`relative w-8 h-8 rounded-lg flex items-center justify-center mr-3 transition-all duration-300 ease-out ${
        hovered ? 'bg-[#608BC1]/20 scale-110' : 'bg-transparent'
      }`}>
        <FontAwesomeIcon
          icon={item.icon}
          className="w-4 h-4 transition-all duration-300 ease-out"
        />
      </div>
      
      <span className="font-medium transition-all duration-300 ease-out">
        {item.label}
      </span>
      
      {/* Bottom Border Animation */}
      <div
        className={`absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-[#133E87] to-[#608BC1] transition-all duration-300 ease-out ${
          hovered ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
        }`}
      />  
    </NavLink>
  );
};

export default SidebarNavItem;