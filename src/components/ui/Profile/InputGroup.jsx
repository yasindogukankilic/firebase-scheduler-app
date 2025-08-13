// InputGroup.jsx
import React from 'react';

const InputGroup = ({ id, label, value, onChange, placeholder, ...props }) => (
  <div className="space-y-3">
    <label htmlFor={id} className="block text-sm font-medium text-[#133E87]">
      {label}
    </label>
    <input
      type="text"
      id={id}
      name={id}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full px-4 py-3 bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-xl text-[#133E87] placeholder-[#608BC1]/60 focus:outline-none focus:ring-0 focus:border-[#133E87] hover:border-[#608BC1] transition-all duration-300"
      {...props}
    />
  </div>
);

export default InputGroup;