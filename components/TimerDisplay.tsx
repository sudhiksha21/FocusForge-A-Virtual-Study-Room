
import React from 'react';
import { TimerMode, TimerStatus } from '../types';

interface TimerDisplayProps {
  timeLeft: number;
  totalTime: number;
  mode: TimerMode;
  status: TimerStatus;
  toggleTimer: () => void;
  resetTimer: () => void;
  switchMode: (mode: TimerMode) => void;
}

const TimerDisplay: React.FC<TimerDisplayProps> = ({ 
  timeLeft, totalTime, mode, status, toggleTimer, resetTimer, switchMode 
}) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((totalTime - timeLeft) / totalTime) * 100;
  const isActive = status === TimerStatus.RUNNING;

  return (
    <div className="flex flex-col items-center">
      {/* Mode Selectors */}
      <div className="flex gap-2 mb-8 bg-gray-100 dark:bg-slate-800 p-1.5 rounded-2xl">
        <button 
          onClick={() => switchMode(TimerMode.FOCUS)}
          className={`px-6 py-2 rounded-xl text-sm font-semibold transition-all ${
            mode === TimerMode.FOCUS 
              ? 'bg-white dark:bg-slate-700 shadow-sm text-indigo-600 dark:text-indigo-400' 
              : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
          }`}
        >
          Focus
        </button>
        <button 
          onClick={() => switchMode(TimerMode.BREAK)}
          className={`px-6 py-2 rounded-xl text-sm font-semibold transition-all ${
            mode === TimerMode.BREAK 
              ? 'bg-white dark:bg-slate-700 shadow-sm text-green-600 dark:text-green-400' 
              : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
          }`}
        >
          Break
        </button>
      </div>

      {/* Main Countdown */}
      <div className="relative mb-10 flex flex-col items-center">
        <div className={`text-8xl md:text-9xl font-bold tracking-tighter tabular-nums ${
          mode === TimerMode.FOCUS ? 'text-indigo-600 dark:text-indigo-500' : 'text-green-600 dark:text-green-500'
        }`}>
          {formatTime(timeLeft)}
        </div>
        <div className="mt-2 text-sm font-medium uppercase tracking-[0.2em] text-gray-400 dark:text-slate-500">
          {status === TimerStatus.PAUSED ? 'Focus Paused' : status === TimerStatus.IDLE ? 'Ready to Start' : 'Keep it up!'}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-3 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden mb-12">
        <div 
          className={`h-full transition-all duration-1000 ease-linear rounded-full ${
            mode === TimerMode.FOCUS ? 'bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]' : 'bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)]'
          }`}
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-6">
        <button 
          onClick={resetTimer}
          className="p-4 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-slate-700 transition"
          aria-label="Reset Timer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>

        <button 
          onClick={toggleTimer}
          className={`w-20 h-20 rounded-full flex items-center justify-center text-white shadow-xl transition-all active:scale-95 ${
            isActive 
              ? 'bg-rose-500 hover:bg-rose-600 shadow-rose-500/20' 
              : mode === TimerMode.FOCUS 
                ? 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-600/20' 
                : 'bg-green-600 hover:bg-green-700 shadow-green-600/20'
          }`}
        >
          {isActive ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="currentColor" viewBox="0 0 24 24">
              <rect x="6" y="4" width="4" height="16" />
              <rect x="14" y="4" width="4" height="16" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 ml-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        <div className="w-14"></div> {/* Spacer to balance reset button */}
      </div>
    </div>
  );
};

export default TimerDisplay;
