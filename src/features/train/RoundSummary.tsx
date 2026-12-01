import { useState } from 'react';
import { View } from 'react-native';

import {
  AppText,
  Button,
  Card as Box,
  CardRows,
  Chip,
  ChipRow,
  Row,
  Screen,
  SectionHeader,
} from '@/components';
import { kindLabel, type CardResult } from '@/cards';
import { isEnabled } from '@/config/features';
import type { Card, CardKind } from '@/content/types';
import { t } from '@/text';
import { useTheme } from '@/theme';

import type { RoundMode } from './round';
import { track } from './track';

/** Svar på frågan efter rundan. I minnet tills lagringen finns. */
export const formatPreferences: CardKind[][] = [];

export interface FormatResult {
  kind: CardKind;
  right: number;
  scored: number;
  skipped: number;
}

export function summarize(cards: Card[], results: Record<string, CardResult>) {
  const perKind = new Map<CardKind, FormatResult>();
  let right = 0;
  let scored = 0;
  for (const c of cards) {
    const r = results[c.id];
    const row = perKind.get(c.kind) ?? { kind: c.kind, right: 0, scored: 0, skipped: 0 };
    if (!r || r.correct === null) row.skipped++;
    else {
      row.scored++;
      scored++;
      if (r.correct) {
        row.right++;
        right++;
      }
    }
    perKind.set(c.kind, row);
  }
  return { right, scored, perKind: [...perKind.values()] };
}

export function RoundSummary({
  cards,
  results,
  onAgain,
  mode,
}: {
  cards: Card[];
  results: Record<string, CardResult>;
  onAgain: () => void;
  mode?: RoundMode;
}) {
  const theme = useTheme();
  const feedback = isEnabled('test1.feedback');
  const intro = mode === 'intro';
  const { right, scored, perKind } = summarize(cards, results);
  const [wanted, setWanted] = useState<CardKind[]>([]);

  const toggle = (kind: CardKind) => {
    const next = wanted.includes(kind) ? wanted.filter((k) => k !== kind) : [...wanted, kind];
    setWanted(next);
    formatPreferences.push(next);
    track('more_of_answered', { kinds: next.join(',') });
  };

  return (
    <Screen>
      <View style={{ gap: theme.space.sm }}>
        <AppText variant="display" accessibilityRole="header">
          {t.train.summaryTitle}
        </AppText>
        <AppText variant="title">{t.train.summaryScore(right, scored)}</AppText>
        {intro && feedback && <AppText>{t.test1.intro.summaryLead}</AppText>}
      </View>

      {feedback && (
        <Button
          label={t.test1.feedbackButton}
          href="/feedback"
          size="lg"
          variant={intro ? 'primary' : 'secondary'}
        />
      )}

      <View style={{ gap: theme.space.md }}>
        <SectionHeader title={t.train.summaryPerFormat} />
        <Box padding="none">
          <CardRows>
            {perKind.map((row) => (
              <Row key={row.kind} justify="space-between">
                <AppText variant="itemTitle">{kindLabel(row.kind)}</AppText>
                <AppText variant="meta" tone="muted">
                  {row.scored > 0
                    ? t.train.summaryFormatResult(row.right, row.scored)
                    : t.train.summarySkipped}
                </AppText>
              </Row>
            ))}
          </CardRows>
        </Box>
      </View>

      <View style={{ gap: theme.space.md }}>
        <AppText variant="heading" accessibilityRole="header">
          {t.train.moreOfQuestion}
        </AppText>
        <ChipRow>
          {perKind.map((row) => (
            <Chip
              key={row.kind}
              label={kindLabel(row.kind)}
              selected={wanted.includes(row.kind)}
              onPress={() => toggle(row.kind)}
            />
          ))}
        </ChipRow>
        {wanted.length > 0 && <AppText tone="muted">{t.train.moreOfThanks}</AppText>}
      </View>

      <View style={{ gap: theme.space.md }}>
        {intro ? (
          <Button label={t.test1.intro.trainMore} href="/trana" variant="secondary" />
        ) : (
          <>
            <Button label={t.train.again} onPress={onAgain} size="lg" />
            <Button label={t.train.backToTrain} href="/trana" variant="secondary" />
          </>
        )}
      </View>
    </Screen>
  );
}
