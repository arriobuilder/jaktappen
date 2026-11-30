import { t } from '@/text';

/** "måndag 30 november" i aktivt språk. Versaler sätts av textstilen. */
export function formatDayHeading(date: Date): string {
  return date.toLocaleDateString(t.locale, { weekday: 'long', day: 'numeric', month: 'long' });
}

export function greetingFor(date: Date): string {
  const h = date.getHours();
  if (h >= 5 && h < 10) return t.greeting.morning;
  if (h >= 10 && h < 17) return t.greeting.day;
  return t.greeting.evening;
}
