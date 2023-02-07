export const formatTaskCount = (count) => {
  return count === 1 ? '1 task' : `${count} tasks`;
};

export const formatPercentage = (completed, total) => {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
};

export const formatTasksLeft = (count) => {
  if (count === 0) return 'All done!';
  return count === 1 ? '1 left' : `${count} left`;
};
