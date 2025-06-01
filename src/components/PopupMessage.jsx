import React, { useEffect } from "react";
import { CheckCircle, XCircle } from "lucide-react";

const variants = {
  success: {
    icon: <CheckCircle className="text-green-600" size={20} />,
    bg: "bg-green-100",
    text: "text-green-800",
  },
  error: {
    icon: <XCircle className="text-red-600" size={20} />,
    bg: "bg-red-100",
    text: "text-red-800",
  },
};

export default function PopupMessage({ message, type = "success", onClose, duration = 4000 }) {
  const style = variants[type] || variants.success;

  useEffect(() => {
    const timeout = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timeout);
  }, [onClose, duration]);

  return (
    <div className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-md shadow-lg flex items-center gap-2 ${style.bg} ${style.text} animate-fade-in`}>
      {style.icon}
      <span className="text-sm font-medium">{message}</span>
      <button onClick={onClose} className="ml-2 text-gray-500 hover:text-gray-700">
        ✕
      </button>
    </div>
  );
}
