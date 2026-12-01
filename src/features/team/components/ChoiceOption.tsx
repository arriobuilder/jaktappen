import { Pressable, View } from 'react-native';

import { AppText } from '@/components';
import { useTheme } from '@/theme';

/**
 * Ett svarsalternativ i en enkelvalsfråga. Rollen `radio` så att skärmläsare säger
 * "vald" / "inte vald". Generell: kan flyttas till `src/components`.
 */
export function ChoiceOption({
  label,
  selected,
  onPress,
  disabled,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
  disabled?: boolean;
}) {
  const theme = useTheme();
  const ring = theme.size.icon;
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityLabel={label}
      accessibilityState={{ checked: selected, disabled: !!disabled }}
      onPress={onPress}
      disabled={disabled}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.space.md,
        minHeight: theme.size.touch + 4,
        paddingHorizontal: theme.space.lg,
        borderRadius: theme.radius.md,
        borderWidth: theme.line.thick,
        borderColor: selected ? theme.color.primary : theme.color.line,
        backgroundColor: theme.color.surface,
      }}
    >
      <View
        aria-hidden
        importantForAccessibility="no-hide-descendants"
        style={{
          width: ring,
          height: ring,
          borderRadius: ring / 2,
          borderWidth: theme.line.thick + 0.5,
          borderColor: selected ? theme.color.primary : theme.color.textMuted,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {selected && (
          <View
            style={{
              width: ring / 2,
              height: ring / 2,
              borderRadius: ring / 4,
              backgroundColor: theme.color.primary,
            }}
          />
        )}
      </View>
      <AppText variant="option" style={{ flex: 1 }}>
        {label}
      </AppText>
    </Pressable>
  );
}
