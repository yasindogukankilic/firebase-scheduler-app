import { X } from 'lucide-react';

// Updated Modal Component with gray-600 border
const Modal = ({ title, onClose, children, size = 'default' }) => {
  const sizeClasses = {
    small: 'max-w-md',
    default: 'max-w-2xl',
    large: 'max-w-4xl',
    xlarge: 'max-w-6xl'
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
      <div className={`bg-[#1a1a1a] rounded-2xl w-full ${sizeClasses[size]} max-h-[90vh] overflow-hidden shadow-2xl border border-gray-600 animate-[scaleIn_0.3s_ease-in-out]`}>
        <div className="flex justify-between items-center p-6 border-b border-gray-600">
          <h2 className="text-white text-xl font-semibold">{title}</h2>
          <button
            className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-gray-800 transition-colors"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">{children}</div>
      </div>
    </div>
  );
};
export default Modal;