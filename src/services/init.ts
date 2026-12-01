import { isEnabled } from '@/config/features';

import { analytics } from './analytics';
import { createBackendAnalyticsProvider } from './backend';
import { identity } from './identity';

/**
 * Körs en gång vid appstart (från rotlayouten). Skapar det anonyma id:t,
 * kopplar det till mätningen och mäter att appen öppnats. Kastar aldrig.
 */
export async function initServices(): Promise<void> {
  try {
    const id = await identity.getAnonymousId();
    analytics.setAnonymousId(id);
  } catch {
    // Utan lagring fungerar appen ändå, bara utan beständigt id.
  }
  // Test1: händelserna skickas anonymt till databasen.
  if (isEnabled('test1.remote')) analytics.setProvider(createBackendAnalyticsProvider());
  analytics.track('app_open');
}
