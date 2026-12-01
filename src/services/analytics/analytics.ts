import type {
  AnalyticsEvent,
  AnalyticsProvider,
  AnalyticsService,
  AnalyticsEventName,
  AnalyticsProps,
} from './types';

export interface AnalyticsOptions {
  /** Hur många händelser bufferten håller. Äldsta faller bort. */
  bufferSize?: number;
  /** Skriv händelser till konsolen. På i utveckling. */
  log?: boolean;
  now?: () => Date;
}

export function createAnalytics({
  bufferSize = 200,
  log = false,
  now = () => new Date(),
}: AnalyticsOptions = {}): AnalyticsService {
  let buffer: AnalyticsEvent[] = [];
  let provider: AnalyticsProvider | null = null;
  let anonymousId: string | undefined;
  const listeners = new Set<() => void>();

  return {
    track(name: AnalyticsEventName, props: AnalyticsProps = {}) {
      const event: AnalyticsEvent = { name, props, at: now().toISOString(), anonymousId };
      buffer = [...buffer, event].slice(-bufferSize);
      if (log) console.log('[analytics]', name, props);
      if (provider) {
        try {
          const r = provider.send(event);
          if (r && typeof (r as Promise<void>).catch === 'function') {
            (r as Promise<void>).catch(() => {});
          }
        } catch {
          // Mätning får aldrig stoppa appen.
        }
      }
      listeners.forEach((l) => l());
    },
    getBuffer: () => buffer,
    clearBuffer() {
      buffer = [];
      listeners.forEach((l) => l());
    },
    setProvider(p) {
      provider = p;
    },
    setAnonymousId(id) {
      anonymousId = id;
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}
