import { View } from 'react-native';

import {
  AppText,
  Card,
  CardRows,
  MockBadge,
  MockNotice,
  Row,
  Screen,
  ScreenHeader,
} from '@/components';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { getNewThisYear } from './data';

export function NewThisYearScreen() {
  const theme = useTheme();
  const n = t.prepare.newThisYear;
  const items = getNewThisYear();
  return (
    <Screen>
      <ScreenHeader title={n.title} eyebrow={n.eyebrow} />
      <MockNotice />
      <Card padding="none">
        <CardRows>
          {items.map((item) => (
            <View key={item.id} style={{ gap: theme.space.xs }}>
              <Row justify="space-between" align="flex-start" gap={theme.space.md}>
                <AppText variant="itemTitle" accessibilityRole="header" style={{ flex: 1 }}>
                  {item.title}
                </AppText>
                <MockBadge />
              </Row>
              <AppText>{item.text}</AppText>
              <AppText variant="meta" tone="muted">
                {n.sourceMissing}
              </AppText>
            </View>
          ))}
        </CardRows>
      </Card>
    </Screen>
  );
}
