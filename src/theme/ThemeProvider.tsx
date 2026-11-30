import { createContext, useContext, type ReactNode } from 'react';

import { activeTheme } from './active';
import type { Theme } from './types';

const ThemeContext = createContext<Theme>(activeTheme);

export function ThemeProvider({
  theme = activeTheme,
  children,
}: {
  theme?: Theme;
  children: ReactNode;
}) {
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export function useTheme(): Theme {
  return useContext(ThemeContext);
}
