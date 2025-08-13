import React from 'react';

export default function TextArea({ label, value, onChange, rows = 4, ...props }) {
  return (
    <div className="flex flex-col gap-1 mb-2">
      {label && <label className="text-sm text-white">{label}</label>}
      <textarea
        value={value}
        onChange={onChange}
        rows={rows}
        className="bg-gray-800 text-white px-3 py-2 rounded border border-gray-700 focus:outline-none focus:ring focus:border-red-400 resize-none"
        {...props}
      />
    </div>
  );
}
