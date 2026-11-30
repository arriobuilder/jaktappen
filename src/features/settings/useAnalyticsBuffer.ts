import { useSyncExternalStore } from 'react';

import { analytics, type AnalyticsService } from '@/services';

export function useAnalyticsBuffer(service: AnalyticsService = analytics) {
  return useSyncExternalStore(service.subscribe, service.getBuffer, service.getBuffer);
}
