// HeaderBarDashboard.jsx
import React, { useState, useRef } from 'react';
import HelpButton from '../../ui/HelpButton';
import ProfileDropdown from './ProfileDropdown';
import NotificationDropdown from './NotificationDropdown';
import { useClickOutside } from '../../../hooks/useClickOutside';

const HeaderBarDashboard = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  const profileRef = useRef(null);
  const notificationRef = useRef(null);

  // Kapsam dışı tıklamaları yönet
  useClickOutside(profileRef, () => setIsProfileOpen(false));
  useClickOutside(notificationRef, () => setIsNotificationOpen(false));

  return (
    <div className="h-[70px] bg-[#F3F3E0] flex items-center justify-end px-5 md:px-8 border-b border-[#608BC1]/30 font-['Poppins'] relative z-[900]">
      {/* Sağ Panel - Optimized Layout */}
      <div className="flex items-center gap-4">
        {/* Yardım Butonu */}
        <div className="flex items-center">
          <HelpButton 
            onClick={() => alert('Yardım sayfasına yönlendirilecek')}
            className="px-4 py-2 flex items-center justify-center bg-[#F3F3E0] text-[#133E87] border border-[#608BC1] rounded-xl transition-all duration-300 ease-out hover:bg-[#F3F3E0] hover:text-[#133E87] hover:scale-105 hover:border-[#133E87]"
          />
        </div>

        {/* Bildirim */}
        <div ref={notificationRef} className="flex items-center">
          <NotificationDropdown
            open={isNotificationOpen}
            setOpen={setIsNotificationOpen}
            closeOther={() => setIsProfileOpen(false)}
          />
        </div>

        {/* Profil */}
        <div ref={profileRef} className="flex items-center">
          <ProfileDropdown
            open={isProfileOpen}
            setOpen={setIsProfileOpen}
            closeOther={() => setIsNotificationOpen(false)}
          />
        </div>
      </div>
    </div>
  );
};

export default HeaderBarDashboard;