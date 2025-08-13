import React from 'react';

export default function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center p-4">
      <div className="bg-gray-900 rounded-lg shadow-lg w-full max-w-2xl overflow-y-auto max-h-[90vh] p-6 relative">
        <h2 className="text-xl font-semibold text-white mb-4">{title}</h2>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white text-xl font-bold"
        >
          ×
        </button>
        <div className="text-white">{children}</div>
      </div>
    </div>
  );
}
