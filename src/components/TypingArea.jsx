import React, { useMemo } from 'react';
import Caret from './Caret';

const TypingArea = ({ text, userInput }) => {
  const characters = useMemo(() => {
    return text.split('').map((char, index) => {
      const typedChar = userInput[index];
      
      let className = "text-text-dim transition-colors duration-200";
      if (typedChar) {
        if (typedChar === char) {
          className = "text-correct";
        } else {
          // If the character is incorrect, paint it red.
          // If it's a space, ensure it visibly has a red background
          if (char === ' ') {
            className = "bg-incorrect/40 text-transparent";
          } else {
            className = "text-incorrect";
          }
        }
      }

      const isActive = index === userInput.length;

      return (
        <span key={index} className="relative inline-block whitespace-pre-wrap">
          {isActive && <span className="absolute -left-[1px] top-0 bottom-0 flex items-center justify-center"><Caret /></span>}
          <span className={className}>
            {char}
          </span>
        </span>
      );
    });
  }, [text, userInput]);

  const isFinished = userInput.length === text.length && text.length > 0;

  return (
    <div className="w-full max-w-4xl mx-auto p-8 rounded-xl bg-primary-surface/50 backdrop-blur-md shadow-2xl border border-white/5 relative">
      <div 
        className="font-mono text-2xl md:text-3xl leading-relaxed tracking-wide select-none whitespace-pre-wrap" 
      >
        {characters}
        {isFinished && <Caret />}
      </div>
    </div>
  );
};

export default TypingArea;
