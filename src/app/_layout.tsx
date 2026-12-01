import { useFonts } from 'expo-font';
import { Stack, router, usePathname, useRootNavigationState } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { isEnabled } from '@/config/features';
import { hasSeenIntro } from '@/features/test1/store';
import { initServices } from '@/services';
import { t } from '@/text';
import { ThemeProvider, activeTheme, useSystemTheme } from '@/theme';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const theme = useSystemTheme();
  const [loaded, error] = useFonts(activeTheme.font.files);
  const intro = useFirstStartIntro();

  useEffect(() => {
    // Anonymt id, mätning av appstart. Kastar aldrig fel.
    initServices();
  }, []);

  useEffect(() => {
    // Skärmläsare väljer uttal efter sidans språk (WCAG 3.1.1).
    if (Platform.OS === 'web') document.documentElement.lang = t.locale.split('-')[0];
  }, []);

  useEffect(() => {
    if ((loaded || error) && intro === 'done') SplashScreen.hideAsync();
  }, [loaded, error, intro]);

  if ((!loaded && !error) || intro === 'checking') return null;

  return (
    <SafeAreaProvider>
      <ThemeProvider theme={theme}>
        <StatusBar style={theme.mode === 'dark' ? 'light' : 'dark'} />
        <Stack screenOptions={{ headerShown: false }} />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

/**
 * Test1: första gången appen öppnas skickas man till välkomstsidan (/valkommen).
 * Länkar direkt till en annan sida (t.ex. /integritet) lämnas i fred.
 */
function useFirstStartIntro(): 'checking' | 'redirect' | 'done' {
  const [state, setState] = useState<'checking' | 'redirect' | 'done'>(() =>
    isEnabled('test1.intro') ? 'checking' : 'done',
  );
  const navReady = !!useRootNavigationState()?.key;
  const pathname = usePathname();
  const redirected = useRef(false);

  useEffect(() => {
    if (state !== 'checking') return;
    let alive = true;
    hasSeenIntro().then((seen) => alive && setState(seen ? 'done' : 'redirect'));
    return () => {
      alive = false;
    };
  }, [state]);

  useEffect(() => {
    if (state !== 'redirect' || !navReady || redirected.current) return;
    redirected.current = true;
    if (pathname === '/') router.replace('/valkommen');
    // Startskärmen göms först när välkomstsidan har tagit över.
    setTimeout(() => setState('done'), 0);
  }, [state, navReady, pathname]);

  return state;
}
