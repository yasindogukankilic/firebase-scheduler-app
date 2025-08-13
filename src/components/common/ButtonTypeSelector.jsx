// src/components/common/ButtonTypeSelector.jsx
import React from 'react';

const ButtonTypeSelector = ({ options, selected, onChange }) => {
  return (
    <div>
      <label className="block text-white font-medium mb-1.5">Etkinlik Buton Tipi</label>
      <div className="grid md:grid-cols-3 gap-3">
        {options.map((btn) => {
          const isActive = selected === btn.id;
          return (
            <div
              key={btn.id}
              onClick={() => onChange(btn.id)}
              className={`cursor-pointer border-2 rounded p-4 transition ${
                isActive ? 'border-red-600 bg-red-900/10' : 'border-[#333] bg-[#1A1A1A] hover:border-gray-500'
              }`}
            >
              <div className="flex items-center mb-2">
                <div className={`h-8 w-8 rounded-full flex items-center justify-center ${isActive ? btn.color : 'bg-[#333]'} text-white`}>
                  {btn.icon}
                </div>
                <span className="text-white ml-3 font-medium">{btn.name}</span>
              </div>
              <p className="text-gray-400 text-sm">{btn.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ButtonTypeSelector;
