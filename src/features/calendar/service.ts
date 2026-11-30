import { mockEventTemplates } from '@/mock/calendar';

import { daysInMonth, pad2 } from './dates';
import type { CalendarEvent, CalendarSource } from './types';

/** Låtsaskälla: lägger ut exempelhändelserna i varje månad. */
export function createMockCalendarSource(): CalendarSource {
  function eventsFor(year: number, month: number): CalendarEvent[] {
    const ym = `${year}-${pad2(month + 1)}`;
    const last = daysInMonth(year, month);
    return mockEventTemplates
      .filter((tpl) => tpl.day <= last)
      .map((tpl) => {
        const date = `${ym}-${pad2(tpl.day)}`;
        return {
          id: `${ym}-${tpl.key}`,
          title: tpl.title,
          start: tpl.start ? `${date}T${tpl.start}` : date,
          end: tpl.end ? `${date}T${tpl.end}` : null,
          allDay: tpl.start == null,
          place: tpl.place,
          description: tpl.description,
          mock: true,
        };
      })
      .sort((a, b) => a.start.localeCompare(b.start));
  }

  return {
    async getEventsForMonth(year, month) {
      return eventsFor(year, month);
    },
    async getEvent(id) {
      const m = /^(\d{4})-(\d{2})-/.exec(id);
      if (!m) return null;
      return eventsFor(Number(m[1]), Number(m[2]) - 1).find((e) => e.id === id) ?? null;
    },
  };
}

/** Kalenderns källa. Byt här när händelserna kommer från laget eller en server. */
export const calendarService: CalendarSource = createMockCalendarSource();

/** Händelser grupperade per dag ("2026-12-03"). */
export function groupByDay(events: CalendarEvent[]): Record<string, CalendarEvent[]> {
  const out: Record<string, CalendarEvent[]> = {};
  for (const e of events) {
    const key = e.start.slice(0, 10);
    (out[key] ??= []).push(e);
  }
  return out;
}
