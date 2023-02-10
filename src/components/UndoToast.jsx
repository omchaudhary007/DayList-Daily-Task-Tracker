import React, { useEffect } from 'react';
import { X } from 'lucide-react';

const UndoToast = ({ message, onUndo, onClose, duration = 5000 }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 animate-slide-up">
      <div className="bg-gray-800 dark:bg-gray-700 text-white px-6 py-4 rounded-lg shadow-lg flex items-center gap-4 min-w-[300px]">
        <span className="flex-1">{message}</span>
        <button
          onClick={onUndo}
          className="px-4 py-1 bg-blue-500 dark:bg-blue-600 hover:bg-blue-600 dark:hover:bg-blue-500 rounded transition-colors font-medium"
        >
          Undo
        </button>
        <button
          onClick={onClose}
          className="p-1 hover:bg-gray-700 dark:hover:bg-gray-600 rounded transition-colors"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
};

export default UndoToast;
