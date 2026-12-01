import { track as send, type AnalyticsEventName, type AnalyticsProps } from '@/services';

/**
 * Mätning för Träna. Skickas till mätningstjänsten (@/services), och sparas även i minnet
 * så att tester kan läsa vad som mättes. Skicka aldrig fritext eller personuppgifter.
 */
export type TrainEventName = Extract<
  AnalyticsEventName,
  'round_started' | 'card_answered' | 'round_completed' | 'more_of_answered' | 'intro_completed'
>;

export interface TrackEvent {
  name: TrainEventName;
  props: AnalyticsProps;
}

const events: TrackEvent[] = [];

export function track(name: TrainEventName, props: AnalyticsProps = {}): void {
  events.push({ name, props });
  send(name, props);
}

export function trackedEvents(): readonly TrackEvent[] {
  return events;
}

export function clearTracked(): void {
  events.length = 0;
}
