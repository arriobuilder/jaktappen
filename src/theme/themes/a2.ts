import {
  SchibstedGrotesk_400Regular,
  SchibstedGrotesk_500Medium,
  SchibstedGrotesk_600SemiBold,
  SchibstedGrotesk_700Bold,
} from '@expo-google-fonts/schibsted-grotesk';

import type { Theme } from '../types';

/** A2 · Höstmorgon. Värden från byggplanen och A2-skärmarna i docs/underlag/a2-referens. */
export const a2: Theme = {
  name: 'A2',
  mode: 'light',
  color: {
    background: '#F4F2EC',
    surface: '#FFFFFF',
    text: '#18211B',
    textMuted: '#5B6459',
    primary: '#1D3B2C',
    onPrimary: '#F4F2EC',
    onPrimaryMuted: '#B9C9BC',
    signal: '#C8551A',
    signalText: '#A8440F',
    line: '#DAD6CA',
    lineLight: '#E4E0D5',
  },
  font: {
    files: {
      SchibstedGrotesk_400Regular,
      SchibstedGrotesk_500Medium,
      SchibstedGrotesk_600SemiBold,
      SchibstedGrotesk_700Bold,
    },
    family: {
      regular: 'SchibstedGrotesk_400Regular',
      medium: 'SchibstedGrotesk_500Medium',
      semibold: 'SchibstedGrotesk_600SemiBold',
      bold: 'SchibstedGrotesk_700Bold',
    },
    fallback: 'System',
  },
  text: {
    display: { size: 26, weight: 'bold', lineHeight: 30, letterSpacing: -0.3 },
    title: { size: 23, weight: 'bold', lineHeight: 29, letterSpacing: -0.2 },
    feature: { size: 20, weight: 'semibold', lineHeight: 26 },
    heading: { size: 17, weight: 'bold' },
    itemTitle: { size: 16, weight: 'semibold' },
    option: { size: 17, weight: 'semibold' },
    button: { size: 15, weight: 'semibold' },
    bodyStrong: { size: 15, weight: 'semibold', lineHeight: 20 },
    body: { size: 15, weight: 'regular', lineHeight: 22 },
    label: { size: 14, weight: 'semibold' },
    meta: { size: 14, weight: 'medium' },
    tab: { size: 13, weight: 'semibold' },
    eyebrow: { size: 12, weight: 'semibold', letterSpacing: 0.8, uppercase: true },
  },
  radius: { sm: 10, md: 12, lg: 14, round: 999 },
  space: { xxs: 4, xs: 6, sm: 8, md: 10, lg: 14, xl: 16, xxl: 20 },
  line: { thin: 1, thick: 1.5, accent: 2 },
  size: { dot: 8, meter: 4, touch: 44, buttonLg: 52, icon: 18 },
  layout: { maxWidth: 480, screenX: 20, screenTop: 30 },
};
