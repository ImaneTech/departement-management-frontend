import React from 'react';
import { CheckCircle, XCircle, X, AlertCircle, Info } from 'lucide-react';

export default function PopupMessage({ type = 'success', message, onClose, onOk }) {
  const getStyles = () => {
    switch (type) {
      case 'success':
        return {
          container: 'bg-green-50',
          icon: <CheckCircle size={48} className="text-green-500" />,
          text: 'text-green-700',
          button: 'bg-green-700 hover:bg-green-800'
        };
      case 'error':
        return {
          container: 'bg-red-50',
          icon: <XCircle size={48} className="text-red-500" />,
          text: 'text-red-700',
          button: 'bg-red-700 hover:bg-red-800'
        };
      case 'warning':
        return {
          container: 'bg-orange-50',
          icon: <AlertCircle size={48} className="text-orange-500" />,
          text: 'text-orange-700',
          button: 'bg-orange-700 hover:bg-orange-800'
        };
      case 'info':
        return {
          container: 'bg-blue-50',
          icon: <Info size={48} className="text-blue-500" />,
          text: 'text-blue-700',
          button: 'bg-blue-700 hover:bg-blue-800'
        };
      default:
        return {
          container: 'bg-green-50',
          icon: <CheckCircle size={48} className="text-green-500" />,
          text: 'text-green-700',
          button: 'bg-green-700 hover:bg-green-800'
        };
    }
  };

  const styles = getStyles();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
      <div className={`relative w-full max-w-xs sm:max-w-sm mx-auto rounded-lg shadow-lg p-6 flex flex-col items-center ${styles.container}`}>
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
          {styles.icon}
        </div>
        {/* Message */}
        <div className={`text-center mb-6 text-base font-medium ${styles.text}`}>{message}</div>
        {/* OK Button */}
        <button
          className={`w-full py-2 rounded-md text-white font-semibold ${styles.button} transition-colors`}
          onClick={onOk || onClose}
        >
          OK
        </button>
      </div>
    </div>
  );
}
