export const calculateWPM = (correctChars, timeInSeconds) => {
  if (timeInSeconds === 0) return 0;
  const timeInMinutes = timeInSeconds / 60;
  // Standard formula: WPM = (correct_characters / 5) / time_in_minutes
  return Math.round(correctChars / 5 / timeInMinutes);
};

export const calculateAccuracy = (correctChars, totalKeystrokes) => {
  if (totalKeystrokes === 0) return 100;
  return Math.round((correctChars / totalKeystrokes) * 100);
};
