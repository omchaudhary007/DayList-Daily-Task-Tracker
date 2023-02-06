const STORAGE_KEY = 'daylist_tasks';
const STORAGE_EXPIRY_HOURS = 24;

export const getStoredData = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return null;
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return null;
  }
};

export const setStoredData = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error writing to localStorage:', error);
  }
};

export const clearStoredData = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing localStorage:', error);
  }
};

export const isDataExpired = (timestamp) => {
  const now = Date.now();
  const hoursPassed = (now - timestamp) / (1000 * 60 * 60);
  return hoursPassed >= STORAGE_EXPIRY_HOURS;
};

export const isMidnightPassed = (timestamp) => {
  const then = new Date(timestamp);
  const now = new Date();
  
  return (
    then.getDate() !== now.getDate() ||
    then.getMonth() !== now.getMonth() ||
    then.getFullYear() !== now.getFullYear()
  );
};
