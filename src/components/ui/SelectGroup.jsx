import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const SelectGroup = ({ label, options = [], value, onChange, onBlur, error, id, placeholder = "Kategori Seçiniz" }) => (
  <div>
    <label htmlFor={id} className="block text-white font-medium mb-2">{label}</label>
    <div className="relative">
      <FontAwesomeIcon 
        icon={['fas', 'chevron-down']} 
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" 
      />
      <select
        id={id}
        value={value || ""}
        onChange={onChange}
        onBlur={onBlur}
        className={`w-full py-2 px-4 bg-black border ${
          error ? 'border-red-600' : 'border-gray-700'
        } rounded-lg text-white appearance-none focus:outline-none focus:border-red-500`}
      >
        <option value="">{placeholder}</option>
        {options && options.map((opt, i) => (
          <option key={i} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
    {error && (
      <div className="text-red-600 text-sm mt-1.5">
        {error}
      </div>
    )}
  </div>
);

export default SelectGroup;