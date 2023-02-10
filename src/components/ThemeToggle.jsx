import React from 'react';
import { Sun, Moon } from 'lucide-react';

const ThemeToggle = ({ theme, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className="fixed top-6 right-6 p-3 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-full shadow-lg hover:shadow-xl transition-all active:scale-95 z-50"
      aria-label="Toggle theme"
    >
      {theme === 'light' ? (
        <Moon size={20} style={{ color: '#6B7280' }} />
      ) : (
        <Sun size={20} style={{ color: '#FCD34D' }} />
      )}
    </button>
  );
};

export default ThemeToggle;
