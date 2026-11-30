/**
 * Mätning för Träna. Tom tills mätningstjänsten finns (byggs av ett annat område).
 * Händelser sparas i minnet så att de kan läsas i tester och skickas vidare senare.
 */
export interface TrackEvent {
  name: string;
  props?: Record<string, unknown>;
}

const events: TrackEvent[] = [];

export function track(name: string, props?: Record<string, unknown>): void {
  events.push({ name, props });
}

export function trackedEvents(): readonly TrackEvent[] {
  return events;
}

export function clearTracked(): void {
  events.length = 0;
}
