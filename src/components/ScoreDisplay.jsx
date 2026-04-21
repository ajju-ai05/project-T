import React from 'react';
import { Activity, MousePointer2, Target } from 'lucide-react';

const ScoreDisplay = ({ wpm, accuracy, elapsedTime }) => {
  return (
    <div className="flex flex-wrap justify-center gap-6 mt-8">
      <div className="flex flex-col items-center p-4 bg-primary-surface rounded-xl border border-white/5 shadow-lg w-32 transition-transform hover:scale-105 duration-300">
        <div className="flex items-center space-x-2 text-text-dim mb-2">
          <Activity size={16} />
          <span className="text-sm font-medium uppercase tracking-wider">WPM</span>
        </div>
        <div className="flex items-baseline space-x-1">
          <span className="text-3xl font-bold text-text-main">{wpm}</span>
        </div>
      </div>
      
      <div className="flex flex-col items-center p-4 bg-primary-surface rounded-xl border border-white/5 shadow-lg w-32 transition-transform hover:scale-105 duration-300">
        <div className="flex items-center space-x-2 text-text-dim mb-2">
          <Target size={16} />
          <span className="text-sm font-medium uppercase tracking-wider">Accuracy</span>
        </div>
        <div className="flex items-baseline space-x-1">
          <span className="text-3xl font-bold text-text-main">{accuracy}</span>
          <span className="text-sm text-text-dim">%</span>
        </div>
      </div>

      <div className="flex flex-col items-center p-4 bg-primary-surface rounded-xl border border-white/5 shadow-lg w-32 transition-transform hover:scale-105 duration-300">
        <div className="flex items-center space-x-2 text-text-dim mb-2">
          <MousePointer2 size={16} />
          <span className="text-sm font-medium uppercase tracking-wider">Time</span>
        </div>
        <div className="flex items-baseline space-x-1">
          <span className="text-3xl font-bold text-text-main">{elapsedTime}</span>
          <span className="text-sm text-text-dim">s</span>
        </div>
      </div>
    </div>
  );
};

export default ScoreDisplay;
