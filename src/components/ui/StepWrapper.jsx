// StepWrapper.jsx
import React from 'react';

const StepWrapper = ({ children }) => (
  <div className="flex-1 overflow-y-auto animate-fadeIn">
    {children}
    <style jsx>{`
      @keyframes fadeIn {
        from { 
          opacity: 0; 
          transform: translateY(12px); 
        }
        to { 
          opacity: 1; 
          transform: translateY(0); 
        }
      }
      .animate-fadeIn {
        animation: fadeIn 0.4s ease-out;
      }
    `}</style>
  </div>
);

export default StepWrapper;