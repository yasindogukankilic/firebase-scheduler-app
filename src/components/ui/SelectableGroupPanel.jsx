// src/components/ui/SelectableGroupPanel.jsx
import React, { useState } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';

const SelectableGroupPanel = ({ title, icon, children }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-[#1A1A1A] rounded-lg overflow-hidden">
      <div
        className="flex items-center p-4 border-b border-[#333] cursor-pointer hover:bg-[#222]"
        onClick={() => setOpen(!open)}
      >
        <div className="w-9 h-9 bg-red-600 text-white flex items-center justify-center rounded-full mr-4">
          {icon}
        </div>
        <h3 className="text-lg font-medium text-white">{title}</h3>
        <div className="ml-auto text-gray-400">{open ? <FaChevronUp /> : <FaChevronDown />}</div>
      </div>

      {open && <div className="p-4">{children}</div>}
    </div>
  );
};

export default SelectableGroupPanel;
