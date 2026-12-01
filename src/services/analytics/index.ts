import { createAnalytics } from './analytics';

export { createAnalytics, type AnalyticsOptions } from './analytics';
export type {
  AnalyticsEvent,
  AnalyticsEventName,
  AnalyticsProps,
  AnalyticsProvider,
  AnalyticsService,
} from './types';

const isDev = typeof __DEV__ !== 'undefined' && __DEV__ && process.env.NODE_ENV !== 'test';

export const analytics = createAnalytics({ log: isDev });
export const track = analytics.track;
