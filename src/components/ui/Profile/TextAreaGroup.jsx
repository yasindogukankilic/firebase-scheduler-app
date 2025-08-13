// TextAreaGroup.jsx
import React from 'react';

const TextAreaGroup = ({ id, label, value, onChange, placeholder, maxLength, rows = 4, showCharCount, ...props }) => (
  <div className="space-y-3">
    <label htmlFor={id} className="block text-sm font-medium text-[#133E87]">
      {label}
    </label>
    <div className="relative">
      <textarea
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        maxLength={maxLength}
        className="w-full px-4 py-3 bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-xl text-[#133E87] placeholder-[#608BC1]/60 focus:outline-none focus:ring-0 focus:border-[#133E87] hover:border-[#608BC1] transition-all duration-300 resize-none"
        {...props}
      />
      {showCharCount && maxLength && (
        <div className="absolute bottom-3 right-3 text-xs text-[#608BC1]/70 bg-[#F3F3E0] px-2 py-1 rounded">
          {value?.length || 0}/{maxLength}
        </div>
      )}
    </div>
  </div>
);

export default TextAreaGroup;