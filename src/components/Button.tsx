import { Link, type Href } from 'expo-router';
import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '@/theme';

import { AppText } from './AppText';

export type ButtonVariant = 'primary' | 'inverse' | 'secondary';
export type ButtonSize = 'md' | 'lg';

export interface ButtonProps {
  label: string;
  onPress?: () => void;
  href?: Href;
  variant?: ButtonVariant;
  size?: ButtonSize;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  /** Förklaring som skärmläsare läser, t.ex. varför knappen är avstängd. */
  accessibilityHint?: string;
  disabled?: boolean;
}

export function Button({
  label,
  onPress,
  href,
  variant = 'primary',
  size = 'md',
  style,
  accessibilityLabel,
  accessibilityHint,
  disabled = false,
}: ButtonProps) {
  const theme = useTheme();
  const colors = {
    primary: { bg: theme.color.primary, fg: 'onPrimary' as const, border: theme.color.primary },
    inverse: { bg: theme.color.onPrimary, fg: 'default' as const, border: theme.color.onPrimary },
    secondary: { bg: theme.color.surface, fg: 'default' as const, border: theme.color.line },
    disabled: { bg: theme.color.lineLight, fg: 'muted' as const, border: theme.color.line },
  }[disabled ? 'disabled' : variant];

  const box: ViewStyle =
    size === 'lg'
      ? { height: theme.size.buttonLg, borderRadius: theme.radius.md }
      : {
          paddingVertical: theme.space.md + 2,
          paddingHorizontal: theme.space.xxl,
          borderRadius: theme.radius.sm,
        };

  const button = (
    <Pressable
      accessibilityRole={href ? 'link' : 'button'}
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled }}
      aria-disabled={disabled}
      disabled={disabled}
      onPress={onPress}
      style={StyleSheet.flatten([
        styles.base,
        box,
        { backgroundColor: colors.bg, borderColor: colors.border, borderWidth: theme.line.thick },
        style,
      ])}
    >
      <AppText variant="button" tone={colors.fg}>
        {label}
      </AppText>
    </Pressable>
  );

  return href && !disabled ? (
    <Link href={href} asChild>
      {button}
    </Link>
  ) : (
    button
  );
}

const styles = StyleSheet.create({
  base: { alignItems: 'center', justifyContent: 'center' },
});
