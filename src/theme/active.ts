import { useColorScheme } from 'react-native';

import { isEnabled } from '@/config/features';

import { a2Dark } from './themes/a2-morkt';
import { a2 } from './themes/a2';
import type { Theme } from './types';

/** Temaparet som används. Byta riktning är att peka om de här raderna. */
export const lightTheme: Theme = a2;
export const darkTheme: Theme = a2Dark;

/** Alla teman, för kontrasttest och inställningar. */
export const themes: Theme[] = [lightTheme, darkTheme];

/** Standard utan hänsyn till telefonens läge (t.ex. i tester). */
export const activeTheme: Theme = lightTheme;

/** Följer telefonens ljusa eller mörka läge, om brytaren för mörkt läge är på. */
export function useSystemTheme(): Theme {
  const scheme = useColorScheme();
  return scheme === 'dark' && isEnabled('theme.dark') ? darkTheme : lightTheme;
}
