import type { FeatureKey } from '@/config/features';
import type { IdeaArea } from '@/services';
import type { Texts } from '@/text';

export interface Idea {
  area: IdeaArea;
  /** Brytaren för hela området. Av = idéskärmen visas i stället. */
  flag: FeatureKey;
  /** Områdets startsida. Undersidor leds hit när brytaren är av. */
  index: '/infor' | '/sla-upp' | '/laget' | '/pass';
  /** Text i `t.ideas.areas`. */
  text: keyof Texts['ideas']['areas'];
  /** Tillbaka-knapp: bara för sidor utanför menyn. */
  back: boolean;
}

/** Idéerna i Test1. En ny idé är en ny rad här, plus text i src/text/sv/ideas.ts. */
export const ideaList: readonly Idea[] = [
  { area: 'prepare', flag: 'area.prepare', index: '/infor', text: 'prepare', back: false },
  { area: 'lookup', flag: 'area.lookup', index: '/sla-upp', text: 'lookup', back: false },
  { area: 'team', flag: 'area.team', index: '/laget', text: 'team', back: false },
  { area: 'pass', flag: 'area.pass', index: '/pass', text: 'pass', back: true },
];

export function getIdea(area: IdeaArea): Idea {
  const idea = ideaList.find((i) => i.area === area);
  if (!idea) throw new Error(`Okänd idé: ${area}`);
  return idea;
}

/** Nyckeln där svaret sparas i telefonen. */
export const voteKey = (area: IdeaArea) => `ideas.vote.${area}`;
