import { Pressable, View } from 'react-native';

import { useTheme } from '@/theme';

import { AppText } from './AppText';

/** Kryssruta med text, t.ex. i checklistor. Hela raden är tryckyta. */
export function Checkbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  const theme = useTheme();
  const box = theme.size.icon + 4;
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      accessibilityState={{ checked }}
      aria-checked={checked}
      onPress={() => onChange(!checked)}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.space.md,
        minHeight: theme.size.touch,
      }}
    >
      <View
        style={{
          width: box,
          height: box,
          borderRadius: theme.radius.sm / 2,
          borderWidth: theme.line.thick + 0.5,
          borderColor: checked ? theme.color.primary : theme.color.textMuted,
          backgroundColor: checked ? theme.color.primary : theme.color.surface,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {checked && (
          <AppText variant="label" tone="onPrimary" aria-hidden>
            ✓
          </AppText>
        )}
      </View>
      <AppText style={{ flex: 1 }}>{label}</AppText>
    </Pressable>
  );
}
