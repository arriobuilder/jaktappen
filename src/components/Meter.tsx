import { View } from 'react-native';

import { useTheme } from '@/theme';

export interface MeterProps {
  /** 0 till 1. */
  value: number;
  accessibilityLabel?: string;
}

export function Meter({ value, accessibilityLabel }: MeterProps) {
  const theme = useTheme();
  const clamped = Math.max(0, Math.min(1, value));
  const bar = { height: theme.size.meter, borderRadius: theme.size.meter / 2 };
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped * 100) }}
      style={[bar, { backgroundColor: theme.color.lineLight }]}
    >
      {clamped > 0 && (
        <View style={[bar, { width: `${clamped * 100}%`, backgroundColor: theme.color.primary }]} />
      )}
    </View>
  );
}
