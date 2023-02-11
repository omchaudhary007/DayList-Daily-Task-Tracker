import React, { useState, useEffect, useCallback } from 'react';
import ProgressRing from './components/ProgressRing';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import UndoToast from './components/UndoToast';
import ThemeToggle from './components/ThemeToggle';
import { getStoredData, setStoredData, clearStoredData, isDataExpired, isMidnightPassed } from './utils/storage';
import { formatTasksLeft } from './utils/formatters';
import { useTheme } from './hooks/useTheme';

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [undoAction, setUndoAction] = useState(null);
  const [showDayChangeMessage, setShowDayChangeMessage] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const storedData = getStoredData();
    if (storedData) {
      const { tasks: storedTasks, timestamp } = storedData;
      if (isDataExpired(timestamp) || isMidnightPassed(timestamp)) {
        clearStoredData();
        setTasks([]);
      } else {
        setTasks(storedTasks);
      }
    }
  }, []);

  useEffect(() => {
    if (tasks.length > 0) {
      setStoredData({ tasks, timestamp: Date.now() });
    } else {
      clearStoredData();
    }
  }, [tasks]);

  useEffect(() => {
    const checkDayChange = () => {
      const storedData = getStoredData();
      if (storedData && isMidnightPassed(storedData.timestamp)) {
        setShowDayChangeMessage(true);
        setTimeout(() => {
          setTasks([]);
          clearStoredData();
          setShowDayChangeMessage(false);
        }, 3000);
      }
    };

    const interval = setInterval(checkDayChange, 60000);
    return () => clearInterval(interval);
  }, []);

  const addTask = useCallback(() => {
    if (!inputValue.trim()) return;

    const newTask = {
      id: Date.now().toString(),
      text: inputValue.trim(),
      completed: false,
      createdAt: Date.now(),
    };

    setTasks((prev) => [...prev, newTask]);
    setInputValue('');
  }, [inputValue]);

  const toggleTask = useCallback((taskId) => {
    setTasks((prev) => {
      const task = prev.find((t) => t.id === taskId);
      if (!task || task.completed) return prev;

      setUndoAction({
        type: 'complete',
        task: { ...task },
        timestamp: Date.now(),
      });

      return prev.map((t) =>
        t.id === taskId ? { ...t, completed: true, completedAt: Date.now() } : t
      );
    });
  }, []);

  const deleteTask = useCallback((taskId) => {
    setTasks((prev) => {
      const task = prev.find((t) => t.id === taskId);
      if (!task) return prev;
      
      setUndoAction({
        type: 'delete',
        task: { ...task },
        timestamp: Date.now(),
      });

      return prev.filter((t) => t.id !== taskId);
    });
  }, []);

  const handleUndo = useCallback(() => {
    if (!undoAction) return;

    const { type, task } = undoAction;

    if (type === 'complete') {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === task.id ? { ...t, completed: false, completedAt: undefined } : t
        )
      );
    } else if (type === 'delete') {
      setTasks((prev) => [...prev, task]);
    }

    setUndoAction(null);
  }, [undoAction]);

  const clearAll = useCallback(() => {
    if (window.confirm('Clear all tasks for today?')) {
      setTasks([]);
      clearStoredData();
      setUndoAction(null);
    }
  }, []);

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const remainingTasks = totalTasks - completedTasks;

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 py-8 px-4 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
        
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">DayList</h1>
          <p className="text-gray-600 dark:text-gray-400">Your daily task companion</p>
        </div>

        <div className="mb-8">
          <ProgressRing
            total={totalTasks}
            completed={completedTasks}
            remaining={remainingTasks}
          />
        </div>

        {totalTasks > 0 && (
          <div className="text-center mb-4">
            <span className="inline-block px-4 py-2 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium">
              {formatTasksLeft(remainingTasks)}
            </span>
          </div>
        )}

        <div className="mb-6">
          <TaskInput
            value={inputValue}
            onChange={setInputValue}
            onAdd={addTask}
            disabled={!inputValue.trim()}
          />
        </div>

        <div className="mb-8">
          <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
        </div>

        {totalTasks > 0 && (
          <div className="text-center">
            <button
              onClick={clearAll}
              className="px-6 py-2 text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors text-sm"
            >
              Clear all
            </button>
          </div>
        )}

        {undoAction && (
          <UndoToast
            message={undoAction.type === 'complete' ? 'Task completed' : 'Task deleted'}
            onUndo={handleUndo}
            onClose={() => setUndoAction(null)}
          />
        )}

        {showDayChangeMessage && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-8 text-center max-w-md mx-4">
              <div className="text-5xl mb-4">🌅</div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">New Day</h2>
              <p className="text-gray-600 dark:text-gray-400">Starting fresh with a clean slate</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
