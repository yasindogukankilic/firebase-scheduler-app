// Modal.jsx
import { X } from 'lucide-react';

const Modal = ({ title, onClose, children, size = 'default' }) => {
  const sizeClasses = {
    small: 'max-w-md',
    default: 'max-w-2xl',
    large: 'max-w-4xl',
    xlarge: 'max-w-6xl'
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
      <div className={`bg-[#F3F3E0] rounded-2xl w-full ${sizeClasses[size]} max-h-[90vh] overflow-hidden shadow-2xl border-2 border-[#608BC1]/30 animate-[scaleIn_0.3s_ease-in-out]`}>
        <div className="flex justify-between items-center p-6 border-b border-[#608BC1]/20">
          <h2 className="text-[#133E87] text-xl font-semibold">{title}</h2>
          <button
            className="text-[#608BC1] hover:text-[#133E87] p-2 rounded-xl hover:bg-[#608BC1]/10 transition-all duration-300"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)] text-[#133E87]">
          {children}
        </div>
      </div>
      
      <style jsx>{`
        @keyframes scaleIn {
          from { 
            opacity: 0; 
            transform: scale(0.9);
          }
          to { 
            opacity: 1; 
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export default Modal;