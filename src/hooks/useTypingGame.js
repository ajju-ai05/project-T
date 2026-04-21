import { useState, useEffect, useCallback } from 'react';
import { calculateWPM, calculateAccuracy } from '../utils/metrics';

export const useTypingGame = (initialText) => {
  const [status, setStatus] = useState('idle'); // idle | in-progress | finished
  const [text, setText] = useState(initialText);
  const [userInput, setUserInput] = useState('');
  
  // Metrics tracking
  const [startTime, setStartTime] = useState(null);
  const [endTime, setEndTime] = useState(null);
  const [correctChars, setCorrectChars] = useState(0);
  const [incorrectChars, setIncorrectChars] = useState(0);
  const [totalKeystrokes, setTotalKeystrokes] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0); // in seconds
  
  // Real-time calculated values
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);

  useEffect(() => {
    setText(initialText);
    resetGame(initialText);
  }, [initialText]);

  const resetGame = useCallback((newText) => {
    setStatus('idle');
    setUserInput('');
    setStartTime(null);
    setEndTime(null);
    setCorrectChars(0);
    setIncorrectChars(0);
    setTotalKeystrokes(0);
    setElapsedTime(0);
    setWpm(0);
    setAccuracy(100);
    if(newText) setText(newText);
  }, []);

  // Timer effect
  useEffect(() => {
    let interval = null;
    if (status === 'in-progress') {
      interval = setInterval(() => {
        setElapsedTime((prev) => prev + 1);
      }, 1000);
    } else if (status === 'finished' || status === 'idle') {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [status]);

  // Update WPM and Accuracy
  useEffect(() => {
    if (elapsedTime > 0) {
      setWpm(calculateWPM(correctChars, elapsedTime));
    }
    if (totalKeystrokes > 0) {
      setAccuracy(calculateAccuracy(correctChars, totalKeystrokes));
    }
  }, [elapsedTime, correctChars, totalKeystrokes]);

  // Global keydown handler
  const handleKeyDown = useCallback((e) => {
    if (status === 'finished') return;
    
    // Check if the current focused element is an input or textarea (like in Login page)
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
      return;
    }

    if (['Shift', 'Control', 'Alt', 'Meta', 'CapsLock', 'Tab'].includes(e.key)) {
      return;
    }

    if (e.key === 'Backspace') {
      setUserInput((prev) => {
        if (prev.length > 0) {
          const removedChar = prev[prev.length - 1];
          const expectedChar = text[prev.length - 1];
          if (removedChar === expectedChar) {
             setCorrectChars((c) => Math.max(0, c - 1));
          } else {
             setIncorrectChars((c) => Math.max(0, c - 1));
          }
        }
        return prev.slice(0, -1);
      });
      return;
    }
    
    if (e.key.length > 1) return;

    if (status === 'idle') {
      setStatus('in-progress');
      setStartTime(Date.now());
    }

    if (e.key === ' ') {
      e.preventDefault(); 
    }

    setUserInput((prev) => {
      const charIndex = prev.length;
      if (charIndex >= text.length) return prev; 
      
      const expectedChar = text[charIndex];
      const newChar = e.key;
      
      setTotalKeystrokes((c) => c + 1);
      if (newChar === expectedChar) {
        setCorrectChars((c) => c + 1);
      } else {
        setIncorrectChars((c) => c + 1);
      }
      
      const updatedInput = prev + newChar;
      
      if (updatedInput.length === text.length) {
        setStatus('finished');
        setEndTime(Date.now());
      }
      
      return updatedInput;
    });

  }, [status, text]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  return {
    status,
    text,
    userInput,
    wpm,
    accuracy,
    elapsedTime,
    resetGame
  };
};
