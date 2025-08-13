// src/components/ui/CheckboxWithLabel.jsx
import React from 'react';

const CheckboxWithLabel = ({ label, icon: Icon, checked, onChange }) => (
  <label className="flex items-center relative pl-8 cursor-pointer select-none">
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      className="peer absolute opacity-0 h-0 w-0"
    />
    <span className="absolute left-0 h-5 w-5 bg-[#222222] border border-[#444444] rounded 
      peer-hover:bg-[#333333] peer-checked:bg-red-600 peer-checked:border-red-600 
      flex items-center justify-center"
    >
      {/* Tik işareti */}
      <svg
        className={`w-2.5 h-2.5 text-white transition-opacity duration-200 ${
          checked ? 'opacity-100' : 'opacity-0'
        }`}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
    </span>
    {Icon && <Icon className="text-red-600 mr-2 ml-2" />}
    <span className="text-white">{label}</span>
  </label>
);

export default CheckboxWithLabel;
