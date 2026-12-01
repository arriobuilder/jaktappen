import { type Href } from 'expo-router';
import { TabList, TabSlot, TabTrigger, Tabs } from 'expo-router/ui';
import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MenuButton } from '@/navigation/MenuButton';
import { menu } from '@/navigation/menu';
import { isEnabled } from '@/config/features';
import { t } from '@/text';
import { useTheme } from '@/theme';

export default function TabsLayout() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const sidePad = Math.max(theme.space.sm, (width - theme.layout.maxWidth) / 2);

  return (
    <Tabs style={{ flex: 1, backgroundColor: theme.color.background }}>
      <TabSlot />
      <TabList
        accessibilityRole="tablist"
        accessibilityLabel={t.menu.label}
        style={{
          backgroundColor: theme.color.surface,
          borderTopWidth: theme.line.thin,
          borderTopColor: theme.color.line,
          paddingHorizontal: sidePad,
          paddingBottom: Math.max(insets.bottom, theme.space.xl + 2),
        }}
      >
        {menu
          .filter((item) => !item.feature || isEnabled(item.feature))
          .map((item) => (
            <TabTrigger key={item.name} name={item.name} href={item.href as Href} asChild>
              <MenuButton label={item.label} icon={item.icon} />
            </TabTrigger>
          ))}
      </TabList>
    </Tabs>
  );
}
