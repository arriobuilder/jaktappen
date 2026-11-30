import { enabledKinds, registry } from '@/cards';
import { allCardsFromFiles } from '@/content/service';
import { CARD_KINDS } from '@/content/types';
import { t } from '@/text';

describe('Kortregistret', () => {
  it('har en renderare och etikett för varje sort i innehållet', () => {
    const kinds = new Set(allCardsFromFiles().map((c) => c.kind));
    for (const k of kinds) {
      expect(registry[k]).toBeDefined();
      expect(typeof registry[k].Renderer).toBe('function');
      expect(registry[k].label).toBe(t.train.kinds[k]);
    }
  });

  it('täcker alla sorter i formatet', () => {
    expect(Object.keys(registry).sort()).toEqual([...CARD_KINDS].sort());
  });

  it('testkorten har minst ett kort per sort', () => {
    const kinds = new Set(
      allCardsFromFiles()
        .filter((c) => c.packages.includes('testkort'))
        .map((c) => c.kind),
    );
    expect([...kinds].sort()).toEqual([...CARD_KINDS].sort());
  });

  it('alla sorter är påslagna i brytarna', () => {
    expect(enabledKinds().sort()).toEqual([...CARD_KINDS].sort());
  });
});
