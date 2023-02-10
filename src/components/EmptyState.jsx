import React from 'react';

const EmptyState = () => {
  return (
    <div className="w-full max-w-2xl mx-auto py-16 text-center">
      <div className="text-6xl mb-4">✨</div>
      <h3 className="text-2xl font-medium text-gray-400 dark:text-gray-500 mb-2">No tasks today</h3>
      <p className="text-gray-400 dark:text-gray-600">What matters today?</p>
    </div>
  );
};

export default EmptyState;
