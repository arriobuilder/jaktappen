import { Text, type TextProps } from 'react-native';

import { useTheme, type TextVariant } from '@/theme';

export type TextTone = 'default' | 'muted' | 'primary' | 'signal' | 'onPrimary' | 'onPrimaryMuted';

export interface AppTextProps extends TextProps {
  variant?: TextVariant;
  tone?: TextTone;
}

/** All text i appen går genom den här. Storlek, vikt och färg kommer från temat. */
export function AppText({
  variant = 'body',
  tone = 'default',
  style,
  children,
  ...rest
}: AppTextProps) {
  const theme = useTheme();
  const token = theme.text[variant];
  const color = {
    default: theme.color.text,
    muted: theme.color.textMuted,
    primary: theme.color.primary,
    signal: theme.color.signalText,
    onPrimary: theme.color.onPrimary,
    onPrimaryMuted: theme.color.onPrimaryMuted,
  }[tone];

  return (
    <Text
      {...rest}
      style={[
        {
          color,
          fontFamily: theme.font.family[token.weight],
          fontSize: token.size,
          lineHeight: token.lineHeight,
          letterSpacing: token.letterSpacing,
          textTransform: token.uppercase ? 'uppercase' : 'none',
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}
