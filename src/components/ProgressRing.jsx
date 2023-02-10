import React from 'react';
import { formatPercentage } from '../utils/formatters';

const ProgressRing = ({ total, completed, remaining }) => {
  const size = 180;
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const percentage = formatPercentage(completed, total);
  const offset = circumference - (percentage / 100) * circumference;

  const showProgress = total > 0;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="transform -rotate-90" width={size} height={size}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            className="stroke-gray-200 dark:stroke-gray-700 transition-colors"
            strokeWidth={strokeWidth}
            fill="none"
          />
          {showProgress && (
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              className="stroke-blue-500 dark:stroke-blue-400 transition-all duration-500 ease-out"
              strokeWidth={strokeWidth}
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
            />
          )}
        </svg>
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            {showProgress ? (
              <>
                <div className="text-5xl font-bold text-gray-900 dark:text-white">{percentage}%</div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">complete</div>
              </>
            ) : (
              <div className="text-2xl text-gray-400 dark:text-gray-600">Start</div>
            )}
          </div>
        </div>
      </div>

      {showProgress && (
        <div className="flex gap-6 text-sm">
          <div className="text-center">
            <div className="font-semibold text-gray-900 dark:text-white">{total}</div>
            <div className="text-gray-600 dark:text-gray-400">total</div>
          </div>
          <div className="text-center">
            <div className="font-semibold text-green-600 dark:text-green-400">{completed}</div>
            <div className="text-gray-600 dark:text-gray-400">done</div>
          </div>
          <div className="text-center">
            <div className="font-semibold text-blue-600 dark:text-blue-400">{remaining}</div>
            <div className="text-gray-600 dark:text-gray-400">left</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProgressRing;
