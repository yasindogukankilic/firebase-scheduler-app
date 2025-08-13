// Sidebar.jsx
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes } from '@fortawesome/free-solid-svg-icons';
import SidebarLogo from './SidebarLogo';
import SidebarNav from './SidebarNav';
import SidebarFooter from './SidebarFooter';
import useSidebarToggle from '../../../hooks/useSidebarToggle';

const Sidebar = () => {
  const { isOpen: mobileOpen, toggle, close } = useSidebarToggle();

  return (
    <>
      {/* Mobile Toggle */}
      <div
        onClick={toggle}
        className="fixed top-5 left-5 z-[1100] w-12 h-12 flex items-center justify-center bg-[#F3F3E0] text-[#133E87] rounded-xl cursor-pointer shadow-lg border border-[#608BC1] lg:hidden transition-all duration-300 ease-out hover:scale-105 hover:shadow-xl hover:bg-[#133E87] hover:text-[#CBDCEB] active:scale-95"
      >
        <FontAwesomeIcon 
          icon={mobileOpen ? faTimes : faBars} 
          className="transition-all duration-300 ease-out" 
        />
      </div>

      {/* Overlay */}
      <div
        onClick={close}
        className={`fixed inset-0 bg-black/60 z-[999] backdrop-blur-sm transition-all duration-500 ease-out ${
          mobileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Sidebar */}
      <div
        className={`w-[260px] h-screen fixed top-0 left-0 z-[1000] bg-[#F3F3E0] border-r border-[#608BC1] shadow-2xl transition-all duration-500 ease-out font-['Poppins'] ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <SidebarLogo />
        <SidebarNav onNavigate={close} />
        <SidebarFooter onNavigate={close} />
      </div>
    </>
  );
};

export default Sidebar;