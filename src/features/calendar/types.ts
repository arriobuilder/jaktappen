export interface CalendarEvent {
  id: string;
  title: string;
  /** Lokal tid, ISO utan tidszon: "2026-12-03T19:00". Heldag: "2026-12-03". */
  start: string;
  end: string | null;
  allDay: boolean;
  place: string;
  description: string;
  mock: boolean;
}

/** Var händelserna kommer ifrån. Byts mot laget eller en server senare. */
export interface CalendarSource {
  getEventsForMonth(year: number, month: number): Promise<CalendarEvent[]>;
  getEvent(id: string): Promise<CalendarEvent | null>;
}
