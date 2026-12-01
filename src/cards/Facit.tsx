import { Linking, Pressable, View } from 'react-native';

import { AppText } from '@/components';
import type { Card } from '@/content/types';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { correctAnswerText } from './scoring';
import type { CardResult } from './types';

export function formatReviewed(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(t.locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/** Facit efter svar: utslag, förklaring, källa och granskningsdatum. Kantlinjen följer A2 kort. */
export function Facit({ card, result }: { card: Card; result: CardResult }) {
  const theme = useTheme();
  const verdict =
    result.correct === null ? t.train.notScored : result.correct ? t.train.right : t.train.wrong;
  const tone = result.correct === null ? 'muted' : result.correct ? 'primary' : 'signal';
  const borderColor =
    result.correct === null
      ? theme.color.line
      : result.correct
        ? theme.color.primary
        : theme.color.signalText;
  const answer = correctAnswerText(card);
  return (
    <View
      accessibilityLiveRegion="polite"
      style={{
        borderLeftWidth: theme.line.accent + 1,
        borderLeftColor: borderColor,
        paddingVertical: 2,
        paddingLeft: theme.space.lg,
        gap: theme.space.xs,
      }}
    >
      <AppText variant="itemTitle" tone={tone} accessibilityRole="header">
        {verdict}
      </AppText>
      {result.correct === false && answer ? (
        <AppText variant="bodyStrong">{`${t.train.correctAnswer}: ${answer}`}</AppText>
      ) : null}
      {card.explanation ? <AppText>{card.explanation}</AppText> : null}
      {card.source.url ? (
        <Pressable
          accessibilityRole="link"
          accessibilityHint={card.source.url}
          onPress={() => Linking.openURL(card.source.url as string)}
          hitSlop={{ top: theme.space.lg, bottom: theme.space.lg }}
        >
          <AppText variant="label" tone="primary">
            {`${t.train.sourcePrefix}: ${card.source.title}`}
          </AppText>
        </Pressable>
      ) : (
        <AppText variant="label" tone="muted">
          {`${t.train.sourcePrefix}: ${card.source.title}`}
        </AppText>
      )}
      <AppText variant="meta" tone="muted">
        {t.source.reviewed(formatReviewed(card.reviewedAt))}
      </AppText>
    </View>
  );
}
