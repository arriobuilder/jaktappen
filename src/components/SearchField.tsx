import { TextInput } from 'react-native';

import { useTheme } from '@/theme';

/** Sökfält. Etiketten krävs, för skärmläsare (WCAG 1.3.1, 3.3.2). */
export function SearchField({
  value,
  onChangeText,
  label,
  placeholder,
}: {
  value: string;
  onChangeText: (v: string) => void;
  label: string;
  placeholder?: string;
}) {
  const theme = useTheme();
  const token = theme.text.body;
  return (
    <TextInput
      accessibilityLabel={label}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={theme.color.textMuted}
      returnKeyType="search"
      autoCorrect={false}
      style={{
        minHeight: theme.size.touch + 4,
        paddingHorizontal: theme.space.lg,
        borderRadius: theme.radius.md,
        borderWidth: theme.line.thick,
        borderColor: theme.color.textMuted,
        backgroundColor: theme.color.surface,
        color: theme.color.text,
        fontFamily: theme.font.family[token.weight],
        fontSize: token.size,
      }}
    />
  );
}
