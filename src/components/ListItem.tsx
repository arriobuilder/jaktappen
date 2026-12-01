import { Link, type Href } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { useTheme } from '@/theme';

import { AppText } from './AppText';

export interface ListItemProps {
  title: string;
  subtitle?: string;
  meta?: string;
  href?: Href;
  onPress?: () => void;
  /** Till vänster, t.ex. en kryssruta eller bild. */
  leading?: ReactNode;
  /** Till höger, t.ex. en etikett. */
  trailing?: ReactNode;
  accessibilityHint?: string;
}

/** En rad i en lista. Används i kort med `CardRows`, eller fristående. */
export function ListItem({
  title,
  subtitle,
  meta,
  href,
  onPress,
  leading,
  trailing,
  accessibilityHint,
}: ListItemProps) {
  const theme = useTheme();
  const content = (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.space.md,
        minHeight: theme.size.touch - 8,
      }}
    >
      {leading}
      <View style={{ flex: 1, gap: 2 }}>
        <AppText variant="itemTitle">{title}</AppText>
        {subtitle ? <AppText tone="muted">{subtitle}</AppText> : null}
      </View>
      {meta ? (
        <AppText variant="meta" tone="muted">
          {meta}
        </AppText>
      ) : null}
      {trailing}
    </View>
  );
  if (!href && !onPress) return content;
  const pressable = (
    <Pressable
      accessibilityRole={href ? 'link' : 'button'}
      accessibilityHint={accessibilityHint}
      onPress={onPress}
    >
      {content}
    </Pressable>
  );
  return href ? (
    <Link href={href} asChild>
      {pressable}
    </Link>
  ) : (
    pressable
  );
}
