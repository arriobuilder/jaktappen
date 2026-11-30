import { Link, type Href } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { AppText } from './AppText';
import { Dot } from './Dot';
import { Row } from './Screen';
import { useTheme } from '@/theme';

/**
 * Klickbar ruta med rubrik och kort text, som "Nytt i år" på Hem.
 * Kanten är tjockare än på vanliga kort, eftersom rutan är en länk.
 */
export function Tile({
  title,
  text,
  href,
  dot,
}: {
  title: string;
  text: string;
  href: Href;
  dot?: boolean;
}) {
  const theme = useTheme();
  return (
    <Link href={href} asChild>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={`${title}. ${text}`}
        style={StyleSheet.flatten([
          {
            flexBasis: '45%',
            flexGrow: 1,
            minHeight: theme.size.touch * 2,
            gap: theme.space.xs,
            paddingVertical: theme.space.lg,
            paddingHorizontal: theme.space.xl,
            borderRadius: theme.radius.lg,
            borderWidth: theme.line.thick,
            borderColor: theme.color.textMuted,
            backgroundColor: theme.color.surface,
          },
        ])}
      >
        <Row gap={theme.space.xs + 1}>
          {dot ? <Dot /> : null}
          <AppText variant="eyebrow" tone="muted">
            {title}
          </AppText>
        </Row>
        <AppText variant="bodyStrong">{text}</AppText>
      </Pressable>
    </Link>
  );
}
