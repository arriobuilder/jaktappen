/**
 * Tema. Färger, typsnitt och mått ligger bara här, aldrig i skärmarna.
 * Steg 0 har bara grundfärgerna från A2. Resten av temat kommer i steg 1.
 */
export const theme = {
  color: {
    background: '#F4F2EC',
    text: '#18211B',
    textMuted: '#5B6459',
  },
  space: {
    screen: 20,
  },
} as const;

export type Theme = typeof theme;
