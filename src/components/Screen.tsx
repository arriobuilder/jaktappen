import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/theme';

/** Ram för en skärm: bakgrund, sidmarginaler och maxbredd på stora skärmar. */
export function Screen({ children, gap }: { children: ReactNode; gap?: number }) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: theme.color.background }}>
      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top + theme.layout.screenTop,
          paddingBottom: theme.space.lg,
          paddingHorizontal: theme.layout.screenX,
          width: '100%',
          maxWidth: theme.layout.maxWidth,
          alignSelf: 'center',
          gap: gap ?? theme.space.xxl,
        }}
      >
        {children}
      </ScrollView>
    </View>
  );
}

export function Row({
  children,
  gap,
  align = 'center',
  justify = 'flex-start',
}: {
  children: ReactNode;
  gap?: number;
  align?: 'center' | 'flex-end' | 'baseline' | 'flex-start';
  justify?: 'flex-start' | 'space-between';
}) {
  return (
    <View style={{ flexDirection: 'row', alignItems: align, justifyContent: justify, gap }}>
      {children}
    </View>
  );
}
