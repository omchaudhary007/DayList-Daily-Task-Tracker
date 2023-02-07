import React, { useRef, useEffect } from 'react';
import { Plus } from 'lucide-react';

const TaskInput = ({ value, onChange, onAdd, disabled }) => {
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !disabled) {
      onAdd();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="flex gap-2">
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="What matters today?"
          className="flex-1 px-4 py-3 border-2 border-gray-200 bg-white text-gray-900 placeholder-gray-400 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
        />
        <button
          onClick={onAdd}
          disabled={disabled}
          className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all flex items-center gap-2 active:scale-95"
        >
          <Plus size={20} />
          <span>Add</span>
        </button>
      </div>
      <p className="text-xs text-gray-500 mt-2 text-center">Resets at 12:00 AM</p>
    </div>
  );
};

export default TaskInput;
