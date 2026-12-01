import { View } from 'react-native';

import { AppText } from '@/components';
import { useTheme } from '@/theme';

import type { NewsBlock } from '../types';

/** Enkel visning av innehållsblock: rubrik, stycke och punktlista. */
export function Blocks({ blocks }: { blocks: NewsBlock[] }) {
  const theme = useTheme();
  return (
    <View style={{ gap: theme.space.lg }}>
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'heading':
            return (
              <AppText key={i} variant="heading" accessibilityRole="header">
                {b.text}
              </AppText>
            );
          case 'paragraph':
            return <AppText key={i}>{b.text}</AppText>;
          case 'list':
            return (
              <View key={i} role="list" style={{ gap: theme.space.xs }}>
                {b.items.map((item, j) => (
                  <View
                    key={j}
                    role="listitem"
                    style={{ flexDirection: 'row', gap: theme.space.sm }}
                  >
                    <AppText aria-hidden importantForAccessibility="no">
                      •
                    </AppText>
                    <AppText style={{ flex: 1 }}>{item}</AppText>
                  </View>
                ))}
              </View>
            );
        }
      })}
    </View>
  );
}
