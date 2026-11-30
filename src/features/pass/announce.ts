import { AccessibilityInfo } from 'react-native';

/** Läser upp en kort text med skärmläsaren (iOS och Android). Webben använder aria-live. */
export function announce(text: string) {
  try {
    AccessibilityInfo.announceForAccessibility(text);
  } catch {
    // Saknas på vissa plattformar.
  }
}
