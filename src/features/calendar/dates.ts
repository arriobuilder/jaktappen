import { t } from '@/text';

export const pad2 = (n: number) => String(n).padStart(2, '0');

/** "2026-12-03" för ett lokalt datum. */
export function dayKey(date: Date): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

export function parseDayKey(key: string): Date {
  const [y, m, d] = key.slice(0, 10).split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function daysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

/** Måndag = 0. */
export function weekdayIndex(date: Date): number {
  return (date.getDay() + 6) % 7;
}

/**
 * Veckorader för en månad (månad 0–11). Tomma platser före och efter är null.
 * Varje rad har sju platser, måndag först.
 */
export function monthGrid(year: number, month: number): (Date | null)[][] {
  const first = new Date(year, month, 1);
  const cells: (Date | null)[] = Array.from({ length: weekdayIndex(first) }, () => null);
  for (let d = 1; d <= daysInMonth(year, month); d++) cells.push(new Date(year, month, d));
  while (cells.length % 7 !== 0) cells.push(null);
  const rows: (Date | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7));
  return rows;
}

export function addMonths(year: number, month: number, delta: number) {
  const d = new Date(year, month + delta, 1);
  return { year: d.getFullYear(), month: d.getMonth() };
}

/** "december 2026". */
export function formatMonth(year: number, month: number): string {
  return new Date(year, month, 1).toLocaleDateString(t.locale, { month: 'long', year: 'numeric' });
}

/** "måndag 1 december". */
export function formatDayLong(date: Date): string {
  return date.toLocaleDateString(t.locale, { weekday: 'long', day: 'numeric', month: 'long' });
}

export function timeOf(iso: string): string {
  return iso.length > 10 ? iso.slice(11, 16) : '';
}
