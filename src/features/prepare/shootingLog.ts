import { mockShootingLog, type MockLogEntry } from '@/mock/prepare';
import { t } from '@/text';

import { createExternalStore, useStore } from '@/lib/externalStore';

export type LogEntry = MockLogEntry;

export interface LogInput {
  date: string;
  distance: string;
  shots: string;
  note: string;
}

export type LogErrors = Partial<Record<keyof LogInput, string>>;

export const NOTE_MAX = 200;

function isValidDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}

function isPositiveInt(value: string): boolean {
  return /^\d+$/.test(value) && Number(value) > 0;
}

/** Kontrollerar formuläret. Tomt objekt betyder att allt är rätt. */
export function validateLogInput(input: LogInput): LogErrors {
  const e = t.prepare.log.errors;
  const errors: LogErrors = {};
  const date = input.date.trim();
  const distance = input.distance.trim();
  const shots = input.shots.trim();
  if (!date) errors.date = e.dateRequired;
  else if (!isValidDate(date)) errors.date = e.dateFormat;
  if (!distance) errors.distance = e.distanceRequired;
  else if (!isPositiveInt(distance)) errors.distance = e.distanceNumber;
  if (!shots) errors.shots = e.shotsRequired;
  else if (!isPositiveInt(shots)) errors.shots = e.shotsNumber;
  if (input.note.trim().length > NOTE_MAX) errors.note = e.noteLength(NOTE_MAX);
  return errors;
}

const store = createExternalStore<readonly LogEntry[]>(mockShootingLog);
let nextId = 1;

export const shootingLogStore = {
  get: store.get,
  subscribe: store.subscribe,
  reset: store.reset,
  add: (input: LogInput): LogEntry => {
    const note = input.note.trim();
    const entry: LogEntry = {
      id: `ny-${nextId++}`,
      date: input.date.trim(),
      distance: Number(input.distance.trim()),
      shots: Number(input.shots.trim()),
      ...(note ? { note } : {}),
    };
    store.set((prev) => [entry, ...prev]);
    return entry;
  },
};

export function useShootingLog(): readonly LogEntry[] {
  return useStore(store);
}
