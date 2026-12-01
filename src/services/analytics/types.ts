/**
 * Mätning från dag ett. Vilken mättjänst som används bestäms i steg 6;
 * den kopplas in som en `AnalyticsProvider`. Skicka aldrig personuppgifter eller exakt position.
 */
export type AnalyticsEventName =
  | 'app_open'
  | 'screen_view'
  | 'pass_position_requested'
  | 'pass_position_result'
  | 'pass_timer_started'
  | 'pass_timer_stopped'
  | 'pass_timer_reset'
  | 'calendar_month_changed'
  | 'calendar_day_selected'
  | 'calendar_event_opened'
  | 'settings_local_data_cleared'
  // Träna
  | 'round_started'
  | 'card_answered'
  | 'round_completed'
  | 'more_of_answered'
  // Test1
  | 'intro_completed'
  | 'idea_viewed'
  | 'idea_voted'
  | 'feedback_opened'
  | 'feedback_submitted';

export type AnalyticsProps = Record<string, string | number | boolean | null>;

export interface AnalyticsEvent {
  name: AnalyticsEventName;
  props: AnalyticsProps;
  /** ISO-tid. */
  at: string;
  anonymousId?: string;
}

export interface AnalyticsProvider {
  send(event: AnalyticsEvent): void | Promise<void>;
}

export interface AnalyticsService {
  track(name: AnalyticsEventName, props?: AnalyticsProps): void;
  /** Händelser i minnet, nyast sist. Visas i utvecklarmenyn. */
  getBuffer(): readonly AnalyticsEvent[];
  clearBuffer(): void;
  setProvider(provider: AnalyticsProvider | null): void;
  setAnonymousId(id: string | undefined): void;
  /** Anropas när bufferten ändras. Returnerar en avregistrering. */
  subscribe(listener: () => void): () => void;
}
