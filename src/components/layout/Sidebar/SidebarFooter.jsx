// SidebarFooter.jsx
import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';
import AvailabilityModal from './AvailabilityModal';

const SidebarFooter = ({ onNavigate }) => {
  const navigate = useNavigate();
  const [isAvailabilityModalOpen, setIsAvailabilityModalOpen] = useState(false);

  const handleCreate = () => {
    setIsAvailabilityModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsAvailabilityModalOpen(false);
    onNavigate?.();
  };

  return (
    <>
      <div className="p-5 border-t border-[#608BC1]/30">
        <button
          onClick={handleCreate}
          className="relative w-full bg-[#133E87] text-white px-4 py-3 rounded-xl font-medium transition-all duration-300 ease-out hover:bg-[#133E87]/90 hover:shadow-lg hover:scale-105 active:scale-95 overflow-hidden group"
        >
          <span className="relative z-10 flex items-center justify-center gap-2">
            <FontAwesomeIcon icon={faPlus} className="w-4 h-4" />
            Etkinlik Oluştur
          </span>
          {/* Shimmer Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-out" />
        </button>
      </div>

      <AvailabilityModal
        isOpen={isAvailabilityModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
};

export default SidebarFooter;