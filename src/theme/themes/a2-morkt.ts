import type { Theme } from '../types';
import { a2 } from './a2';

/**
 * A2 mörkt läge, för kvällen i soffan (designunderlaget, känsla och färg).
 * PROTOTYP: färgerna är ett första förslag och ska prövas med ögonen.
 * Samma typsnitt och mått som A2. Bara färgerna skiljer.
 */
export const a2Dark: Theme = {
  ...a2,
  name: 'A2 mörkt',
  mode: 'dark',
  color: {
    background: '#111915',
    surface: '#1A241F',
    text: '#EEF0EA',
    textMuted: '#A9B3A7',
    primary: '#9CCBAA',
    onPrimary: '#0F1F17',
    onPrimaryMuted: '#2C4537',
    signal: '#E07A3F',
    signalText: '#F2A472',
    line: '#34413A',
    lineLight: '#2A352F',
  },
};
