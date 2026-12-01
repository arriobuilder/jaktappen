import type { CardKind } from '@/content/types';
import type { Answer3, Experience, Test1Feedback } from '@/services';
import { t } from '@/text';

export const TEXT_MAX = 1000;
export const ANSWERS: Answer3[] = ['ja', 'kanske', 'nej'];
export const EXPERIENCES: Experience[] = ['ny', 'nagra-ar', 'van'];

/** Formulärets läge. Allt utom första frågan är frivilligt. */
export interface FeedbackDraft {
  wouldUse: Answer3 | null;
  why: string;
  moreOf: CardKind[];
  missing: string;
  experience: Experience | null;
}

export const emptyDraft: FeedbackDraft = {
  wouldUse: null,
  why: '',
  moreOf: [],
  missing: '',
  experience: null,
};

export interface FeedbackErrors {
  wouldUse?: string;
}

export function validateFeedback(d: FeedbackDraft): FeedbackErrors {
  return d.wouldUse ? {} : { wouldUse: t.test1.feedback.wouldUseError };
}

/** Gör om formuläret till det som skickas. Tomma fält skickas inte. */
export function toFeedback(d: FeedbackDraft): Test1Feedback {
  if (!d.wouldUse) throw new Error('wouldUse saknas');
  const why = d.why.trim();
  const missing = d.missing.trim();
  return {
    wouldUse: d.wouldUse,
    ...(why ? { why: why.slice(0, TEXT_MAX) } : {}),
    ...(d.moreOf.length ? { moreOf: [...d.moreOf] } : {}),
    ...(missing ? { missing: missing.slice(0, TEXT_MAX) } : {}),
    ...(d.experience ? { experience: d.experience } : {}),
  };
}
