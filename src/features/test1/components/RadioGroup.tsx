import { Pressable, View } from 'react-native';

import { AppText, FormMessage } from '@/components';
import { useTheme } from '@/theme';

export interface RadioOption<T extends string> {
  value: T;
  label: string;
}

/**
 * Radioknappar med synlig fråga. Gruppen har rollen radiogroup och frågan som namn,
 * varje val rollen radio med aria-checked. Valet visas med en fylld ring, inte bara färg.
 * Fel läses upp (FormMessage).
 */
export function RadioGroup<T extends string>({
  label,
  note,
  options,
  value,
  onChange,
  error,
}: {
  label: string;
  /** Kort tillägg efter frågan, t.ex. "Krävs" eller "Frivilligt". */
  note?: string;
  options: RadioOption<T>[];
  value: T | null;
  onChange: (v: T) => void;
  error?: string;
}) {
  const theme = useTheme();
  const ring = theme.size.icon + 2;
  return (
    <View style={{ gap: theme.space.sm }}>
      <AppText variant="heading" accessibilityRole="header">
        {label}
      </AppText>
      {note ? (
        <AppText variant="meta" tone="muted">
          {note}
        </AppText>
      ) : null}
      <View
        accessibilityRole="radiogroup"
        accessibilityLabel={label}
        aria-invalid={!!error}
        style={{ gap: theme.space.xs }}
      >
        {options.map((o) => {
          const checked = o.value === value;
          return (
            <Pressable
              key={o.value}
              accessibilityRole="radio"
              accessibilityLabel={o.label}
              accessibilityState={{ checked }}
              aria-checked={checked}
              onPress={() => onChange(o.value)}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: theme.space.md,
                minHeight: theme.size.touch,
                paddingHorizontal: theme.space.lg,
                borderRadius: theme.radius.md,
                borderWidth: theme.line.thick,
                borderColor: checked ? theme.color.primary : theme.color.line,
                backgroundColor: theme.color.surface,
              }}
            >
              <View
                style={{
                  width: ring,
                  height: ring,
                  borderRadius: theme.radius.round,
                  borderWidth: theme.line.thick + 0.5,
                  borderColor: checked ? theme.color.primary : theme.color.textMuted,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {checked && (
                  <View
                    style={{
                      width: ring / 2,
                      height: ring / 2,
                      borderRadius: theme.radius.round,
                      backgroundColor: theme.color.primary,
                    }}
                  />
                )}
              </View>
              <AppText variant={checked ? 'bodyStrong' : 'body'} style={{ flex: 1 }}>
                {o.label}
              </AppText>
            </Pressable>
          );
        })}
      </View>
      {error ? <FormMessage text={error} tone="error" /> : null}
    </View>
  );
}
