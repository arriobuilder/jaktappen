import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { AppText, Badge } from '@/components';
import type { CardMedia } from '@/content/types';
import { t } from '@/text';
import { useTheme } from '@/theme';

export type OptionState = 'idle' | 'selected' | 'correct' | 'wrong' | 'dimmed';

/** Svarsalternativ enligt A2 kort. Färg bär aldrig betydelsen ensam: markeringen står också i text. */
export function OptionButton({
  label,
  letter,
  state = 'idle',
  onPress,
  disabled,
  role = 'button',
  trailing,
}: {
  label: string;
  letter?: string;
  state?: OptionState;
  onPress?: () => void;
  disabled?: boolean;
  role?: 'button' | 'checkbox' | 'radio';
  trailing?: ReactNode;
}) {
  const theme = useTheme();
  const border =
    state === 'correct' || state === 'selected'
      ? theme.color.primary
      : state === 'wrong'
        ? theme.color.signalText
        : theme.color.line;
  const mark =
    state === 'correct' ? t.train.correctMark : state === 'wrong' ? t.train.wrongMark : undefined;
  const checked = state === 'selected' || state === 'correct' || state === 'wrong';
  return (
    <Pressable
      accessibilityRole={role}
      accessibilityLabel={mark ? `${label}, ${mark}` : label}
      accessibilityState={
        role === 'button' ? { disabled: !!disabled } : { checked, disabled: !!disabled }
      }
      disabled={disabled}
      onPress={onPress}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.space.lg,
        minHeight: theme.size.touch,
        paddingVertical: theme.space.lg,
        paddingHorizontal: theme.space.xl,
        borderRadius: theme.radius.md,
        backgroundColor: theme.color.surface,
        borderWidth:
          state === 'idle' || state === 'dimmed' ? theme.line.thick : theme.line.accent + 1,
        borderColor: border,
      }}
    >
      {letter ? (
        <AppText variant="label" tone="muted">
          {letter}
        </AppText>
      ) : null}
      <AppText variant="option" style={{ flex: 1 }}>
        {label}
      </AppText>
      {mark ? (
        <AppText variant="meta" tone={state === 'correct' ? 'primary' : 'signal'}>
          {mark}
        </AppText>
      ) : null}
      {trailing}
    </Pressable>
  );
}

export function optionState(
  id: string,
  { picked, correct, answered }: { picked: string[]; correct: string[]; answered: boolean },
): OptionState {
  if (!answered) return picked.includes(id) ? 'selected' : 'idle';
  if (correct.includes(id)) return 'correct';
  if (picked.includes(id)) return 'wrong';
  return 'dimmed';
}

export const LETTERS = 'ABCDEFGHIJ';

/** Ram för bild eller ljud. Visar platshållare tills licensen är kontrollerad och filen finns. */
export function MediaFrame({ media, kind }: { media?: CardMedia; kind: 'image' | 'audio' }) {
  const theme = useTheme();
  const missing = !media || !media.licenseVerified;
  const text = kind === 'audio' ? t.train.soundMissing : t.train.imageMissing;
  return (
    <View
      accessible
      accessibilityRole={kind === 'image' ? 'image' : 'text'}
      accessibilityLabel={missing ? text : (media?.caption ?? '')}
      style={{
        aspectRatio: kind === 'image' ? 4 / 3 : undefined,
        minHeight: kind === 'audio' ? theme.size.buttonLg * 1.5 : undefined,
        borderRadius: theme.radius.lg,
        borderWidth: theme.line.thick,
        borderColor: theme.color.line,
        borderStyle: 'dashed',
        backgroundColor: theme.color.surface,
        alignItems: 'center',
        justifyContent: 'center',
        padding: theme.space.xl,
        gap: theme.space.sm,
      }}
    >
      {missing ? (
        <>
          <AppText variant="label" tone="muted">
            {text}
          </AppText>
          <Badge label={t.train.needsMedia} tone="signal" />
        </>
      ) : null}
    </View>
  );
}

/** Stor knapp för val med två lägen, t.ex. sant/falskt och skjut/skjut inte. */
export function BigChoice({
  label,
  onPress,
  state = 'idle',
  disabled,
}: {
  label: string;
  onPress: () => void;
  state?: OptionState;
  disabled?: boolean;
}) {
  const theme = useTheme();
  const mark =
    state === 'correct' ? t.train.correctMark : state === 'wrong' ? t.train.wrongMark : undefined;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={mark ? `${label}, ${mark}` : label}
      accessibilityState={{
        disabled: !!disabled,
        selected: state === 'wrong' || state === 'correct',
      }}
      disabled={disabled}
      onPress={onPress}
      style={{
        flex: 1,
        minHeight: theme.size.buttonLg * 1.4,
        alignItems: 'center',
        justifyContent: 'center',
        gap: theme.space.xxs,
        borderRadius: theme.radius.md,
        backgroundColor: theme.color.surface,
        borderWidth:
          state === 'idle' || state === 'dimmed' ? theme.line.thick : theme.line.accent + 1,
        borderColor:
          state === 'correct'
            ? theme.color.primary
            : state === 'wrong'
              ? theme.color.signalText
              : theme.color.line,
      }}
    >
      <AppText variant="option">{label}</AppText>
      {mark ? (
        <AppText variant="meta" tone={state === 'correct' ? 'primary' : 'signal'}>
          {mark}
        </AppText>
      ) : null}
    </Pressable>
  );
}
