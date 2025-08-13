import React from 'react';

export default function Input({ label, value, onChange, type = 'text', ...props }) {
  return (
    <div className="flex flex-col gap-1 mb-2">
      {label && <label className="text-sm text-white">{label}</label>}
      <input
        type={type}
        value={value}
        onChange={onChange}
        className="bg-gray-800 text-white px-3 py-2 rounded border border-gray-700 focus:outline-none focus:ring focus:border-red-400"
        {...props}
      />
    </div>
  );
}
