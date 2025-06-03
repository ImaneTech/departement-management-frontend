import React, { useEffect } from 'react';
import { CheckCircle, XCircle, X } from 'lucide-react';

export default function Toast({ type = 'success', message, onClose }) {
  const isSuccess = type === 'success';

  useEffect(() => {
    const timer = setTimeout(() => {
      onClose && onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`fixed bottom-6 right-6 z-50 min-w-[250px] max-w-xs flex items-center px-4 py-3 rounded-lg shadow-lg ${isSuccess ? 'bg-green-50' : 'bg-red-50'}`}>
      <div className="mr-3 flex items-center">
        {isSuccess ? (
          <CheckCircle size={28} className="text-green-500" />
        ) : (
          <XCircle size={28} className="text-red-500" />
        )}
      </div>
      <div className={`flex-1 text-sm ${isSuccess ? 'text-green-700' : 'text-red-700'}`}>{message}</div>
      <button
        className="ml-3 text-gray-400 hover:text-gray-600"
        onClick={onClose}
        aria-label="Fermer"
      >
        <X size={18} />
      </button>
    </div>
  );
} 