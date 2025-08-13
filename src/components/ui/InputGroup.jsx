// src/components/common/InputGroup.jsx
import React from 'react';

const InputGroup = ({ 
  label, 
  value = '', 
  onChange, 
  onBlur, 
  placeholder = '', 
  error = '', 
  id,
  type = 'text'
}) => (
  <div>
    <label htmlFor={id} className="block text-white font-medium mb-2">
      {label}
    </label>
    <input
      type={type}
      id={id}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      placeholder={placeholder}
      className={`w-full py-2 px-4 bg-black border ${
        error ? 'border-red-600' : 'border-gray-700'
      } rounded-lg text-white transition-colors focus:border-red-500 focus:outline-none`}
    />
    {error && <div className="text-red-600 text-sm mt-1.5">{error}</div>}
  </div>
);

export default InputGroup; 