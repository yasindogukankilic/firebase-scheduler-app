import React from 'react';

export default function Select({ label, value, onChange, options = [], ...props }) {
  return (
    <div className="flex flex-col gap-1 mb-2">
      {label && <label className="text-sm text-white">{label}</label>}
      <select
        value={value}
        onChange={onChange}
        className="bg-gray-800 text-white px-3 py-2 rounded border border-gray-700 focus:outline-none focus:ring focus:border-red-400"
        {...props}
      >
        <option value="">Seçiniz</option>
        {options.map((opt, index) => (
          <option key={index} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
