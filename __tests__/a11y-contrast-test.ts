import { AA, contrast } from '@/lib/contrast';
import { activeTheme as th } from '@/theme';

/**
 * WCAG 2.2 AA, 1.4.3 och 1.4.11. Alla par som byggstenarna använder.
 * Läggs en ny ton eller yta till ska paret läggas till här.
 */
const c = th.color;
const text: [string, string, string][] = [
  ['text på bakgrund', c.text, c.background],
  ['text på yta', c.text, c.surface],
  ['dämpad text på bakgrund', c.textMuted, c.background],
  ['dämpad text på yta', c.textMuted, c.surface],
  ['grön text (länk) på bakgrund', c.primary, c.background],
  ['grön text (länk) på yta', c.primary, c.surface],
  ['signaltext på bakgrund', c.signalText, c.background],
  ['signaltext på yta', c.signalText, c.surface],
  ['ljus text på grön', c.onPrimary, c.primary],
  ['dämpad ljus text på grön', c.onPrimaryMuted, c.primary],
  ['text på ljus knapp i grönt kort', c.text, c.onPrimary],
];
const nonText: [string, string, string][] = [
  ['mätarens fyllning mot spåret', c.primary, c.lineLight],
  ['aktiv flikmarkering mot yta', c.primary, c.surface],
  ['ljus knapp mot grönt kort', c.onPrimary, c.primary],
];

describe(`Kontrast, tema ${th.name}`, () => {
  it.each(text)('%s klarar 4,5:1', (_name, fg, bg) => {
    expect(contrast(fg, bg)).toBeGreaterThanOrEqual(AA.text);
  });
  it.each(nonText)('%s klarar 3:1', (_name, fg, bg) => {
    expect(contrast(fg, bg)).toBeGreaterThanOrEqual(AA.nonText);
  });
});
