import Constants from 'expo-constants';

import type { AnalyticsEvent, AnalyticsProvider } from '../analytics/types';
import { identity } from '../identity';

import { backendClient, type BackendClient } from './client';

export type Answer3 = 'ja' | 'kanske' | 'nej';
export type Experience = 'ny' | 'nagra-ar' | 'van';
export type IdeaArea = 'prepare' | 'lookup' | 'team' | 'pass';

export interface Test1Feedback {
  wouldUse: Answer3;
  why?: string;
  moreOf?: string[];
  missing?: string;
  experience?: Experience;
}

const trimOrNull = (s: string | undefined, max: number) => {
  const v = s?.trim();
  return v ? v.slice(0, max) : null;
};

/** Svar och röster från Test1. Anonymt: bara det id som skapats i telefonen. */
export function createTest1Service(client: BackendClient = backendClient) {
  return {
    async submitFeedback(f: Test1Feedback): Promise<void> {
      await client.insert('test1_feedback', {
        anonymous_id: await identity.getAnonymousId(),
        would_use: f.wouldUse,
        why: trimOrNull(f.why, 1000),
        more_of: f.moreOf?.slice(0, 12) ?? null,
        missing: trimOrNull(f.missing, 1000),
        experience: f.experience ?? null,
        app_version: Constants.expoConfig?.version ?? null,
      });
    },
    async voteIdea(area: IdeaArea, vote: Answer3): Promise<void> {
      await client.insert('test1_idea_votes', {
        anonymous_id: await identity.getAnonymousId(),
        area,
        vote,
      });
    },
  };
}

export const test1 = createTest1Service();

/**
 * Skickar mätningens händelser till databasen, några i taget. Fel ignoreras:
 * mätning får aldrig störa den som testar.
 */
export function createBackendAnalyticsProvider(
  client: BackendClient = backendClient,
  { batchSize = 10, flushMs = 5000 } = {},
): AnalyticsProvider & { flush(): Promise<void> } {
  let queue: AnalyticsEvent[] = [];
  let timer: ReturnType<typeof setTimeout> | undefined;

  async function flush() {
    if (timer) clearTimeout(timer);
    timer = undefined;
    const batch = queue;
    queue = [];
    if (batch.length === 0) return;
    try {
      await client.insert(
        'test1_events',
        batch.map((e) => ({
          anonymous_id: e.anonymousId ?? null,
          name: e.name,
          props: e.props,
          at: e.at,
        })),
      );
    } catch {
      // Tappas hellre än att störa. Test1 är litet.
    }
  }

  return {
    send(event) {
      queue.push(event);
      if (queue.length >= batchSize) return flush();
      if (!timer) timer = setTimeout(flush, flushMs);
    },
    flush,
  };
}
