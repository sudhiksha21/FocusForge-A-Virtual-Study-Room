
import React from 'react';
import { SWITCH_LIMIT } from '../types';

interface SidebarProps {
  tabSwitches: number;
}

const Sidebar: React.FC<SidebarProps> = ({ tabSwitches }) => {
  const percentage = (tabSwitches / SWITCH_LIMIT) * 100;
  
  return (
    <div className="space-y-6">
      {/* Distraction Meter */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-md border border-gray-100 dark:border-slate-800">
        <h3 className="text-lg font-semibold mb-2">Focus Meter</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Tab switching detection</p>
        
        <div className="relative h-4 w-full bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden mb-2">
          <div 
            className={`h-full transition-all duration-500 rounded-full ${
              tabSwitches >= 4 ? 'bg-red-500' : 'bg-indigo-500'
            }`}
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
        <div className="flex justify-between text-xs font-medium">
          <span>{tabSwitches} switches</span>
          <span>Max {SWITCH_LIMIT}</span>
        </div>
        
        <div className="mt-4 p-3 bg-indigo-50 dark:bg-indigo-500/10 rounded-xl text-xs text-indigo-700 dark:text-indigo-400 leading-relaxed">
          <strong>Tip:</strong> Switching tabs pauses your timer and adds a time penalty. Stay focused on your primary task!
        </div>
      </div>

      {/* Ethics & Privacy */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-md border border-gray-100 dark:border-slate-800">
        <div className="flex items-center gap-2 mb-3">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          <h3 className="font-semibold">Privacy Pledge</h3>
        </div>
        <ul className="text-xs space-y-3 text-gray-600 dark:text-gray-400 list-disc pl-4">
          <li>No browsing history is ever tracked or stored.</li>
          <li>Tab switching is monitored locally via browser APIs only.</li>
          <li>Video calls use secure peer-to-peer encryption.</li>
          <li>FocusForge doesn't use cookies to profile you.</li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
