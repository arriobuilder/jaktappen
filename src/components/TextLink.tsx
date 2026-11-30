import { Link, type Href } from 'expo-router';
import { Pressable } from 'react-native';

import { useTheme } from '@/theme';

import { AppText } from './AppText';

/** Textlänk. Tryckytan förstoras på höjden så att den blir minst 44 punkter (WCAG 2.5.8). */
export function TextLink({ href, label }: { href: Href; label: string }) {
  const theme = useTheme();
  const slop = theme.space.lg;
  return (
    <Link href={href} asChild>
      <Pressable
        accessibilityRole="link"
        hitSlop={{ top: slop, bottom: slop, left: theme.space.sm, right: theme.space.sm }}
      >
        <AppText variant="label" tone="primary">
          {label}
        </AppText>
      </Pressable>
    </Link>
  );
}
