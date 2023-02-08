import React, { useState, useEffect, useCallback } from 'react';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import { getStoredData, setStoredData, clearStoredData, isDataExpired, isMidnightPassed } from './utils/storage';

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');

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
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId ? { ...t, completed: true, completedAt: Date.now() } : t
      )
    );
  }, []);

  const deleteTask = useCallback((taskId) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  }, []);

  const clearAll = useCallback(() => {
    if (window.confirm('Clear all tasks for today?')) {
      setTasks([]);
      clearStoredData();
    }
  }, []);

  return (
    <div className="min-h-screen bg-white py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">DayList</h1>
          <p className="text-gray-600">Your daily task companion</p>
        </div>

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

        {tasks.length > 0 && (
          <div className="text-center">
            <button
              onClick={clearAll}
              className="px-6 py-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors text-sm"
            >
              Clear all
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
