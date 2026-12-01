import type { ReactNode } from 'react';
import { View } from 'react-native';

import { useTheme } from '@/theme';

export function ChipRow({ children }: { children: ReactNode }) {
  const theme = useTheme();
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: theme.space.sm }}>{children}</View>
  );
}
