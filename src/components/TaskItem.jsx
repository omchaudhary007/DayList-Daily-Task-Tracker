import React, { useState, useEffect } from 'react';
import { Check, Trash2, X } from 'lucide-react';

const TaskItem = ({ task, onToggle, onDelete }) => {
  const [isCompleting, setIsCompleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteTimer, setDeleteTimer] = useState(null);

  const handleToggle = () => {
    if (task.completed) return;
    setIsCompleting(true);
    
    setTimeout(() => {
      onToggle(task.id);
    }, 700);
  };

  const handleDeleteClick = () => {
    setShowDeleteConfirm(true);
    
    const timer = setTimeout(() => {
      onDelete(task.id);
      setShowDeleteConfirm(false);
    }, 300);
    
    setDeleteTimer(timer);
  };

  const handleCancelDelete = () => {
    if (deleteTimer) {
      clearTimeout(deleteTimer);
      setDeleteTimer(null);
    }
    setShowDeleteConfirm(false);
  };

  useEffect(() => {
    return () => {
      if (deleteTimer) {
        clearTimeout(deleteTimer);
      }
    };
  }, [deleteTimer]);

  const isCompleted = task.completed || isCompleting;

  return (
    <div
      className={`
        group relative bg-white border-2 rounded-lg p-4 transition-all duration-300
        ${isCompleted ? 'border-green-200 bg-green-50' : 'border-gray-200 hover:border-gray-300'}
        ${isCompleting ? 'bubble-burst' : ''}
        ${showDeleteConfirm ? 'ring-2 ring-red-400' : ''}
      `}
    >
      <div className="flex items-center gap-3">
        <button
          onClick={handleToggle}
          disabled={task.completed}
          className={`
            flex-shrink-0 w-6 h-6 rounded border-2 flex items-center justify-center transition-all
            ${isCompleted 
              ? 'bg-green-500 border-green-500' 
              : 'border-gray-300 hover:border-blue-500 active:scale-90'
            }
          `}
        >
          {isCompleted && <Check size={16} style={{ color: '#FFFFFF' }} />}
        </button>

        <span
          className={`
            flex-1 text-gray-900 transition-all
            ${isCompleting ? 'strike-through' : ''}
            ${task.completed ? 'opacity-0' : ''}
          `}
        >
          {task.text}
        </span>

        <button
          onClick={handleDeleteClick}
          className="opacity-0 group-hover:opacity-100 p-2 text-red-500 hover:bg-red-50 rounded transition-all active:scale-90"
        >
          <Trash2 size={18} />
        </button>

        {showDeleteConfirm && (
          <button
            onClick={handleCancelDelete}
            className="absolute right-2 top-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all animate-pulse"
          >
            <X size={16} />
          </button>
        )}
      </div>
    </div>
  );
};

export default TaskItem;
