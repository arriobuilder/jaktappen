import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import { storage } from '@/services';

/** Nycklar i lagringen för Test1. */
export const INTRO_SEEN_KEY = 'test1.introSeen';
export const FEEDBACK_SENT_KEY = 'test1.feedbackSent';

/** Läser en flagga. Fel i lagringen räknas som `fallback`, så att appen aldrig fastnar. */
async function readFlag(key: string, fallback: boolean): Promise<boolean> {
  try {
    const v = await storage.get<boolean>(key);
    return v === true;
  } catch {
    return fallback;
  }
}

async function writeFlag(key: string): Promise<void> {
  try {
    await storage.set(key, true);
  } catch {
    // Utan lagring visas välkomstsidan igen nästa gång. Inget mer händer.
  }
}

/** Har välkomstsidan visats? Vid fel: ja, så att ingen skickas dit om och om igen. */
export const hasSeenIntro = () => readFlag(INTRO_SEEN_KEY, true);
export const markIntroSeen = () => writeFlag(INTRO_SEEN_KEY);
export const hasSentFeedback = () => readFlag(FEEDBACK_SENT_KEY, false);
export const markFeedbackSent = () => writeFlag(FEEDBACK_SENT_KEY);

/** Har svaren skickats? Läses om varje gång skärmen visas. `undefined` medan det laddar. */
export function useFeedbackSent(): boolean | undefined {
  const [sent, setSent] = useState<boolean | undefined>(undefined);
  useFocusEffect(
    useCallback(() => {
      let alive = true;
      hasSentFeedback().then((v) => alive && setSent(v));
      return () => {
        alive = false;
      };
    }, []),
  );
  return sent;
}
