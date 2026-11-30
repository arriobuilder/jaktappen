import { Pressable } from 'react-native';

import { useTheme } from '@/theme';

import { AppText } from './AppText';

/** Valbar etikett, t.ex. för kategorier och filter. */
export function Chip({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected?: boolean;
  onPress?: () => void;
}) {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: !!selected }}
      aria-checked={!!selected}
      onPress={onPress}
      style={{
        minHeight: theme.size.touch - 8,
        justifyContent: 'center',
        paddingHorizontal: theme.space.lg,
        borderRadius: theme.radius.round,
        borderWidth: theme.line.thick,
        borderColor: selected ? theme.color.primary : theme.color.line,
        backgroundColor: selected ? theme.color.primary : theme.color.surface,
      }}
    >
      <AppText variant="label" tone={selected ? 'onPrimary' : 'default'}>
        {label}
      </AppText>
    </Pressable>
  );
}

/** Rad med chips som radbryts. */
export { ChipRow } from './ChipRow';
