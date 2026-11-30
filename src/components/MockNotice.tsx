import { View } from 'react-native';

import { t } from '@/text';
import { useTheme } from '@/theme';

import { AppText } from './AppText';

/**
 * Märkning för låtsasinnehåll. Varje skärm eller del som visar låtsasdata ska ha en.
 * Sök på `MockNotice` och `MockBadge` för att hitta allt som ska bytas ut.
 */
export function MockNotice({ text = t.mock.notice }: { text?: string }) {
  const theme = useTheme();
  return (
    <View
      accessibilityRole="text"
      style={{
        borderLeftWidth: theme.line.accent + 1,
        borderLeftColor: theme.color.signal,
        paddingLeft: theme.space.md,
        paddingVertical: theme.space.xxs,
      }}
    >
      <AppText variant="meta" tone="signal">
        {text}
      </AppText>
    </View>
  );
}

/** Liten etikett "Låtsas" på enskilda rader eller kort. */
export function MockBadge() {
  return <Badge label={t.mock.badge} tone="signal" />;
}

export function Badge({
  label,
  tone = 'muted',
}: {
  label: string;
  tone?: 'muted' | 'signal' | 'primary';
}) {
  const theme = useTheme();
  const border = {
    muted: theme.color.line,
    signal: theme.color.signalText,
    primary: theme.color.primary,
  }[tone];
  return (
    <View
      style={{
        alignSelf: 'flex-start',
        borderWidth: theme.line.thin,
        borderColor: border,
        borderRadius: theme.radius.round,
        paddingHorizontal: theme.space.sm,
        paddingVertical: 2,
      }}
    >
      <AppText variant="eyebrow" tone={tone}>
        {label}
      </AppText>
    </View>
  );
}
