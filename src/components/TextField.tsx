import { TextInput, View, type TextInputProps } from 'react-native';

import { AppText } from './AppText';
import { useTheme } from '@/theme';

/**
 * Textfält med synlig etikett och felmeddelande som läses upp (WCAG 1.3.1, 3.3.1, 3.3.2).
 */
export function TextField({
  label,
  value,
  onChangeText,
  error,
  hint,
  placeholder,
  keyboardType,
  autoCapitalize,
  autoComplete,
  multiline,
}: {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  error?: string;
  hint?: string;
  placeholder?: string;
  keyboardType?: TextInputProps['keyboardType'];
  autoCapitalize?: TextInputProps['autoCapitalize'];
  autoComplete?: TextInputProps['autoComplete'];
  multiline?: boolean;
}) {
  const theme = useTheme();
  const token = theme.text.body;
  return (
    <View style={{ gap: theme.space.xs }}>
      <AppText variant="label" aria-hidden importantForAccessibility="no">
        {label}
      </AppText>
      <TextInput
        accessibilityLabel={label}
        accessibilityHint={error ?? hint}
        aria-invalid={!!error}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.color.textMuted}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        autoComplete={autoComplete}
        autoCorrect={false}
        multiline={multiline}
        style={{
          minHeight: multiline ? theme.size.touch * 2 : theme.size.touch + 4,
          paddingHorizontal: theme.space.lg,
          paddingVertical: theme.space.md,
          borderRadius: theme.radius.md,
          borderWidth: theme.line.thick,
          borderColor: error ? theme.color.signalText : theme.color.textMuted,
          backgroundColor: theme.color.surface,
          color: theme.color.text,
          fontFamily: theme.font.family[token.weight],
          fontSize: token.size,
          textAlignVertical: multiline ? 'top' : 'center',
        }}
      />
      {hint && !error ? (
        <AppText variant="meta" tone="muted">
          {hint}
        </AppText>
      ) : null}
      {error ? <FormMessage text={error} tone="error" /> : null}
    </View>
  );
}

/** Meddelande efter en handling. Fel och bekräftelser läses upp direkt (WCAG 4.1.3). */
export function FormMessage({ text, tone = 'info' }: { text: string; tone?: 'info' | 'error' }) {
  return (
    <AppText
      variant="label"
      tone={tone === 'error' ? 'signal' : 'primary'}
      accessibilityRole={tone === 'error' ? 'alert' : 'text'}
      accessibilityLiveRegion={tone === 'error' ? 'assertive' : 'polite'}
      aria-live={tone === 'error' ? 'assertive' : 'polite'}
    >
      {text}
    </AppText>
  );
}
