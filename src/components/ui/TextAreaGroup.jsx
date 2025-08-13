// src/components/common/TextAreaGroup.jsx
import React from 'react';

const TextAreaGroup = ({
  label,
  value = '',
  onChange,
  onBlur,
  placeholder = '',
  error = '',
  id,
  rows = 4,
  maxLength,
  showCharCount = false
}) => (
  <div>
    <label htmlFor={id} className="block text-white font-medium mb-2">
      {label}
    </label>
    <textarea
      id={id}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      placeholder={placeholder}
      rows={rows}
      maxLength={maxLength}
      className={`w-full py-2 px-4 bg-black border ${
        error ? 'border-red-600' : 'border-gray-700'
      } rounded-lg text-white transition-colors focus:border-red-500 focus:outline-none`}
    />
    <div className="flex justify-between mt-1.5">
      {showCharCount && maxLength && (
        <div className="text-sm text-gray-400">
          {value.length} / {maxLength} karakter
        </div>
      )}
      {!showCharCount && <div />}
      {error && <div className="text-red-600 text-sm">{error}</div>}
    </div>
  </div>
);

export default TextAreaGroup;