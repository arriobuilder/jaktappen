import { View } from 'react-native';

import { useTheme } from '@/theme';

import { AppText } from './AppText';
import { Button } from './Button';

/** Tomt läge: när en lista saknar innehåll eller något inte är byggt än. */
export function EmptyState({
  title,
  text,
  action,
}: {
  title: string;
  text?: string;
  action?: { label: string; onPress: () => void };
}) {
  const theme = useTheme();
  return (
    <View
      style={{ alignItems: 'flex-start', gap: theme.space.sm, paddingVertical: theme.space.xl }}
    >
      <AppText variant="itemTitle">{title}</AppText>
      {text ? <AppText tone="muted">{text}</AppText> : null}
      {action ? <Button label={action.label} onPress={action.onPress} variant="secondary" /> : null}
    </View>
  );
}
