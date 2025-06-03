import React from 'react';
import { CheckCircle, XCircle, X } from 'lucide-react';

export default function PopupMessage({ type = 'success', message, onClose, onOk }) {
  const isSuccess = type === 'success';
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
      <div className={`relative w-full max-w-xs sm:max-w-sm mx-auto rounded-lg shadow-lg p-6 flex flex-col items-center ${isSuccess ? 'bg-green-50' : 'bg-red-50'}`}>
        {/* Exit button */}
        <button
          className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
          onClick={onClose}
          aria-label="Fermer"
        >
          <X size={20} />
        </button>
        {/* Icon */}
        <div className="mb-4 flex items-center justify-center">
          {isSuccess ? (
            <CheckCircle size={48} className="text-green-500" />
          ) : (
            <XCircle size={48} className="text-red-500" />
          )}
        </div>
        {/* Message */}
        <div className={`text-center mb-6 text-base font-medium ${isSuccess ? 'text-green-700' : 'text-red-700'}`}>{message}</div>
        {/* OK Button */}
        <button
          className={`w-full py-2 rounded-md text-white font-semibold ${isSuccess ? 'bg-green-700 hover:bg-green-800' : 'bg-red-700 hover:bg-red-800'} transition-colors`}
          onClick={onOk || onClose}
        >
          OK
        </button>
      </div>
    </div>
  );
}
