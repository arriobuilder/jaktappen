import { useCallback, useEffect, useState } from 'react';

/** Väntetimer som ren data: tid som räknats plus när den senast startades. */
export interface TimerState {
  startedAt: number | null;
  accumulated: number;
}

export const initialTimer: TimerState = { startedAt: null, accumulated: 0 };

export function elapsed(state: TimerState, now: number): number {
  return state.accumulated + (state.startedAt == null ? 0 : now - state.startedAt);
}

export function startTimer(state: TimerState, now: number): TimerState {
  return state.startedAt == null ? { ...state, startedAt: now } : state;
}

export function stopTimer(state: TimerState, now: number): TimerState {
  return state.startedAt == null ? state : { startedAt: null, accumulated: elapsed(state, now) };
}

export function useWaitTimer(clock: () => number = Date.now) {
  const [state, setState] = useState<TimerState>(initialTimer);
  const [now, setNow] = useState(clock);
  const running = state.startedAt != null;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setNow(clock()), 1000);
    return () => clearInterval(id);
  }, [running, clock]);

  const start = useCallback(() => {
    const n = clock();
    setNow(n);
    setState((s) => startTimer(s, n));
  }, [clock]);
  const stop = useCallback(() => {
    const n = clock();
    setNow(n);
    setState((s) => stopTimer(s, n));
  }, [clock]);
  const reset = useCallback(() => setState(initialTimer), []);

  return { elapsedMs: elapsed(state, running ? now : 0), running, start, stop, reset };
}
