// IconInputGroup.jsx
import React from 'react';

const IconInputGroup = ({
  id,
  label,
  icon,
  value,
  onChange,
  placeholder,
  type = 'text',
  helpText,
  showToggle = false,
  toggleValue = false,
  onToggleChange,
  toggleLabel = "Profilde göster",
  ...props
}) => (
  <div className="space-y-3">
    <div className="flex justify-between items-center">
      <label htmlFor={id} className="block text-sm font-medium text-[#133E87]">
        {label}
      </label>
      {showToggle && (
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id={`${id}-toggle`}
            checked={toggleValue}
            onChange={onToggleChange}
            className="w-4 h-4 rounded border-2 border-[#608BC1] text-[#133E87] focus:ring-[#133E87] focus:ring-offset-0 bg-[#F3F3E0]"
          />
          <label htmlFor={`${id}-toggle`} className="text-sm text-[#608BC1]">
            {toggleLabel}
          </label>
        </div>
      )}
    </div>
    
    <div className="relative">
      <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
        {icon}
      </div>
      <input
        type={type}
        id={id}
        name={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-4 py-3 pl-12 bg-[#F3F3E0] border-2 border-[#608BC1]/30 rounded-xl text-[#133E87] placeholder-[#608BC1]/60 focus:outline-none focus:ring-0 focus:border-[#133E87] hover:border-[#608BC1] transition-all duration-300"
        {...props}
      />
    </div>
    
    {helpText && (
      <p className="text-xs text-[#608BC1]/70 mt-2 ml-1 font-medium">
        {helpText}
      </p>
    )}
  </div>
);

export default IconInputGroup;