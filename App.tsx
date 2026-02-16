
import React, { useState, useEffect, useCallback } from 'react';
import { TimerMode, TimerStatus, FOCUS_TIME, BREAK_TIME, SWITCH_LIMIT, PENALTY_SECONDS } from './types';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import TimerDisplay from './components/TimerDisplay';
import VideoGrid from './components/VideoGrid';
import Notification from './components/Notification';

const App: React.FC = () => {
  const [mode, setMode] = useState<TimerMode>(TimerMode.FOCUS);
  const [status, setStatus] = useState<TimerStatus>(TimerStatus.IDLE);
  const [timeLeft, setTimeLeft] = useState<number>(FOCUS_TIME);
  const [tabSwitches, setTabSwitches] = useState<number>(0);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [showWarning, setShowWarning] = useState<string | null>(null);

  // Toggle Theme
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Timer Logic
  useEffect(() => {
    let interval: number | undefined;

    if (status === TimerStatus.RUNNING && timeLeft > 0) {
      interval = window.setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      // Auto switch modes or finish
      setStatus(TimerStatus.IDLE);
      if (mode === TimerMode.FOCUS) {
        setMode(TimerMode.BREAK);
        setTimeLeft(BREAK_TIME);
        setShowWarning("Focus session complete! Take a well-deserved break.");
      } else {
        setMode(TimerMode.FOCUS);
        setTimeLeft(FOCUS_TIME);
        setShowWarning("Break ended. Ready for another focus session?");
      }
    }

    return () => clearInterval(interval);
  }, [status, timeLeft, mode]);

  // Tab Switching Detection (Page Visibility API)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && status === TimerStatus.RUNNING && mode === TimerMode.FOCUS) {
        setTabSwitches((prev) => {
          const nextCount = prev + 1;
          
          if (nextCount >= SWITCH_LIMIT) {
            setStatus(TimerStatus.PAUSED);
            setTimeLeft((t) => t + PENALTY_SECONDS);
            setShowWarning(`Focus interrupted! Tab switch limit (${SWITCH_LIMIT}) reached. Added 5 min penalty.`);
            return 0; // Reset counter after penalty to avoid infinite loops if they switch again instantly
          }
          
          return nextCount;
        });
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [status, mode]);

  const toggleTimer = () => {
    if (status === TimerStatus.RUNNING) {
      setStatus(TimerStatus.PAUSED);
    } else {
      setStatus(TimerStatus.RUNNING);
    }
  };

  const resetTimer = () => {
    setStatus(TimerStatus.IDLE);
    setTimeLeft(mode === TimerMode.FOCUS ? FOCUS_TIME : BREAK_TIME);
    setTabSwitches(0);
  };

  const switchMode = (newMode: TimerMode) => {
    setMode(newMode);
    setStatus(TimerStatus.IDLE);
    setTimeLeft(newMode === TimerMode.FOCUS ? FOCUS_TIME : BREAK_TIME);
    setTabSwitches(0);
  };

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300">
      <Header 
        isDarkMode={isDarkMode} 
        setIsDarkMode={setIsDarkMode} 
        mode={mode} 
      />
      
      <main className="flex-1 container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Sidebar: Stats & Ethics */}
        <div className="lg:col-span-3 order-2 lg:order-1">
          <Sidebar tabSwitches={tabSwitches} />
        </div>

        {/* Center Content: Timer & Controls */}
        <div className="lg:col-span-6 flex flex-col items-center justify-start space-y-8 order-1 lg:order-2">
          <div className="w-full bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-slate-800">
            <TimerDisplay 
              timeLeft={timeLeft} 
              totalTime={mode === TimerMode.FOCUS ? FOCUS_TIME : BREAK_TIME}
              mode={mode}
              status={status}
              toggleTimer={toggleTimer}
              resetTimer={resetTimer}
              switchMode={switchMode}
            />
          </div>
          
          <div className="w-full">
            <VideoGrid isMuted={mode === TimerMode.FOCUS && status === TimerStatus.RUNNING} />
          </div>
        </div>

        {/* Right Content: Friend Activity/Log Placeholder */}
        <div className="lg:col-span-3 order-3 hidden lg:block">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-md border border-gray-100 dark:border-slate-800 h-full">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              Virtual Library
            </h3>
            <div className="space-y-4">
              <div className="p-3 bg-gray-50 dark:bg-slate-800/50 rounded-xl">
                <p className="text-sm font-medium">Alex is focusing...</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Deep study mode</p>
              </div>
              <div className="p-3 bg-gray-50 dark:bg-slate-800/50 rounded-xl opacity-60">
                <p className="text-sm font-medium">Sam went offline</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Session ended 10m ago</p>
              </div>
            </div>
            <div className="mt-8">
              <p className="text-xs text-center text-gray-400">Join a private room to invite your friends specifically.</p>
              <button className="mt-4 w-full py-2 px-4 bg-indigo-500 text-white rounded-xl hover:bg-indigo-600 transition text-sm font-medium">
                Create Study Room
              </button>
            </div>
          </div>
        </div>
      </main>

      {showWarning && (
        <Notification 
          message={showWarning} 
          onClose={() => setShowWarning(null)} 
        />
      )}

      <footer className="py-4 text-center text-xs text-gray-500 dark:text-gray-400">
        FocusForge © 2024 • No data collected • Local distraction tracking only
      </footer>
    </div>
  );
};

export default App;
