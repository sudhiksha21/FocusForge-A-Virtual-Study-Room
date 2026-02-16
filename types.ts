
export enum TimerMode {
  FOCUS = 'FOCUS',
  BREAK = 'BREAK'
}

export enum TimerStatus {
  IDLE = 'IDLE',
  RUNNING = 'RUNNING',
  PAUSED = 'PAUSED'
}

export interface AppState {
  mode: TimerMode;
  status: TimerStatus;
  timeLeft: number;
  tabSwitches: number;
  isDarkMode: boolean;
}

export const FOCUS_TIME = 25 * 60; // 25 minutes
export const BREAK_TIME = 5 * 60;  // 5 minutes
export const SWITCH_LIMIT = 5;
export const PENALTY_SECONDS = 5 * 60; // 5 minute penalty
