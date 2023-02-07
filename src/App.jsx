import React, { useState, useEffect, useCallback } from 'react';
import TaskInput from './components/TaskInput';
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

        {/* Task list will be added in next commit */}
        {tasks.length > 0 && (
          <div className="text-center text-gray-500 mt-8">
            {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'} added
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
