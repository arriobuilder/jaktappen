import { t } from '@/text';

/** "07:43" i enhetens tidszon, eller tankstreck om tiden saknas. */
export function formatClock(date: Date | null): string {
  if (!date) return '–';
  return date.toLocaleTimeString(t.locale, { hour: '2-digit', minute: '2-digit' });
}

/** "12:05" eller "1:02:05" för en väntetimer. */
export function formatDuration(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}
