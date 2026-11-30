import { Pressable, type PressableProps } from 'react-native';
import type { ComponentProps } from 'react';

import { AppText, Icon, hasIcon, type IconName } from '@/components';
import { useTheme } from '@/theme';

type Props = PressableProps &
  Pick<ComponentProps<typeof Pressable>, 'ref'> & {
    isFocused?: boolean;
    label: string;
    icon?: IconName;
  };

/** En flik i menyn. Får `isFocused` och `ref` från TabTrigger. */
export function MenuButton({ isFocused, label, icon, ...rest }: Props) {
  const theme = useTheme();
  const showIcon = icon && hasIcon(icon);
  return (
    <Pressable
      {...rest}
      accessibilityRole="tab"
      accessibilityState={{ selected: isFocused }}
      style={{
        flex: 1,
        alignItems: 'center',
        gap: theme.space.xxs,
        paddingTop: theme.space.lg,
        paddingBottom: theme.space.md,
        borderTopWidth: theme.line.accent,
        borderTopColor: isFocused ? theme.color.primary : 'transparent',
      }}
    >
      {showIcon && (
        <Icon name={icon} color={isFocused ? theme.color.text : theme.color.textMuted} />
      )}
      <AppText variant="tab" tone={isFocused ? 'default' : 'muted'}>
        {label}
      </AppText>
    </Pressable>
  );
}
