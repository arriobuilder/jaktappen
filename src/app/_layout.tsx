import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Platform } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { initServices } from '@/services';
import { t } from '@/text';
import { ThemeProvider, activeTheme, useSystemTheme } from '@/theme';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const theme = useSystemTheme();
  const [loaded, error] = useFonts(activeTheme.font.files);

  useEffect(() => {
    // Anonymt id, mätning av appstart. Kastar aldrig fel.
    initServices();
  }, []);

  useEffect(() => {
    // Skärmläsare väljer uttal efter sidans språk (WCAG 3.1.1).
    if (Platform.OS === 'web') document.documentElement.lang = t.locale.split('-')[0];
  }, []);

  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync();
  }, [loaded, error]);

  if (!loaded && !error) return null;

  return (
    <SafeAreaProvider>
      <ThemeProvider theme={theme}>
        <StatusBar style={theme.mode === 'dark' ? 'light' : 'dark'} />
        <Stack screenOptions={{ headerShown: false }} />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
