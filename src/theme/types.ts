import type { FontSource } from 'expo-font';

export type FontWeightKey = 'regular' | 'medium' | 'semibold' | 'bold';

/** Textstilar. Skärmar och byggstenar väljer stil, aldrig storlek eller vikt direkt. */
export type TextVariant =
  | 'display'
  | 'title'
  | 'feature'
  | 'heading'
  | 'itemTitle'
  | 'option'
  | 'button'
  | 'bodyStrong'
  | 'body'
  | 'label'
  | 'meta'
  | 'tab'
  | 'eyebrow';

export interface TextStyleToken {
  size: number;
  weight: FontWeightKey;
  lineHeight?: number;
  letterSpacing?: number;
  uppercase?: boolean;
}

export interface Theme {
  name: string;
  /** Ljust eller mörkt. Styr statusraden och vad som räknas som tema för kvällen. */
  mode: 'light' | 'dark';
  color: {
    background: string;
    surface: string;
    text: string;
    textMuted: string;
    primary: string;
    onPrimary: string;
    onPrimaryMuted: string;
    signal: string;
    signalText: string;
    line: string;
    lineLight: string;
  };
  font: {
    /** Typsnittsfiler som laddas vid start. Nyckeln är familjenamnet. */
    files: Record<string, FontSource>;
    family: Record<FontWeightKey, string>;
    fallback: string;
  };
  text: Record<TextVariant, TextStyleToken>;
  radius: { sm: number; md: number; lg: number; round: number };
  space: { xxs: number; xs: number; sm: number; md: number; lg: number; xl: number; xxl: number };
  line: { thin: number; thick: number; accent: number };
  size: {
    dot: number;
    meter: number;
    touch: number;
    buttonLg: number;
    icon: number;
  };
  layout: { maxWidth: number; screenX: number; screenTop: number };
}
