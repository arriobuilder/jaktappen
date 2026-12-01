import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Pressable, View } from 'react-native';

import { AppText, Badge, Button, EmptyState, Meter, Row, Screen } from '@/components';
import { CardView, Facit, kindLabel, type CardResult } from '@/cards';
import type { Card } from '@/content/types';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { buildRound, type RoundRequest } from './round';
import { RoundSummary } from './RoundSummary';
import { savedStore, useSaved } from './savedStore';
import { track } from './track';

function close() {
  if (router.canGoBack()) router.back();
  else router.replace('/trana');
}

/** En kortrunda enligt A2 kort: stäng, mätare, kort, facit, spara och nästa. */
export function RoundScreen({ request }: { request: RoundRequest }) {
  const theme = useTheme();
  const [cards, setCards] = useState<Card[] | null>(null);
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<Record<string, CardResult>>({});
  const [done, setDone] = useState(false);
  const saved = useSaved();
  // När kortet visades, för tiden per kort.
  const shownAt = useRef(0);
  const key = JSON.stringify({ ...request, shuffle: undefined });

  useEffect(() => {
    let alive = true;
    buildRound(request).then((c) => {
      if (!alive) return;
      setCards(c);
      setIndex(0);
      setResults({});
      setDone(false);
      shownAt.current = Date.now();
      track('round_started', { mode: request.mode, count: c.length });
    });
    return () => {
      alive = false;
    };
    // Byggs om bara när förfrågan ändras.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  if (!cards) return <Screen>{null}</Screen>;

  if (cards.length === 0) {
    return (
      <Screen>
        <CloseButton />
        <EmptyState title={t.train.noCards} text={t.train.noCardsText} />
      </Screen>
    );
  }

  if (done) {
    return (
      <RoundSummary
        cards={cards}
        results={results}
        mode={request.mode}
        onAgain={() => {
          setIndex(0);
          setResults({});
          setDone(false);
          shownAt.current = Date.now();
          track('round_started', { mode: request.mode, count: cards.length });
        }}
      />
    );
  }

  const card = cards[index];
  const result = results[card.id] ?? null;
  const total = cards.length;
  const isLast = index === total - 1;
  const isSaved = saved.includes(card.id);

  const answer = (r: CardResult) => {
    setResults((prev) => ({ ...prev, [card.id]: r }));
    track('card_answered', {
      cardId: r.cardId,
      kind: r.kind,
      category: card.category,
      correct: r.correct,
      ms: Math.max(0, Date.now() - shownAt.current),
    });
  };
  const next = () => {
    if (isLast) {
      setDone(true);
      const scored = Object.values(results).filter((r) => r.correct !== null);
      track('round_completed', {
        correct: scored.filter((r) => r.correct).length,
        total,
      });
    } else {
      setIndex((i) => i + 1);
      shownAt.current = Date.now();
    }
  };

  return (
    <Screen gap={theme.space.xl}>
      <Row gap={theme.space.lg}>
        <CloseButton />
        <View style={{ flex: 1 }}>
          <Meter
            value={(index + 1) / total}
            accessibilityLabel={t.train.progressLabel(index + 1, total)}
          />
        </View>
        <AppText variant="meta" tone="muted">
          {t.train.progress(index + 1, total)}
        </AppText>
      </Row>

      <View style={{ gap: theme.space.sm }}>
        <AppText variant="eyebrow" tone="muted">
          {t.train.eyebrow(t.train.categories[card.category], kindLabel(card.kind))}
        </AppText>
        {card.status === 'needs-media' && <Badge label={t.train.needsMedia} tone="signal" />}
        <AppText variant="title" accessibilityRole="header">
          {card.prompt}
        </AppText>
      </View>

      <CardView key={card.id} card={card} answered={result} onAnswer={answer} />

      {result && <Facit card={card} result={result} />}

      <Row gap={theme.space.md}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={isSaved ? t.train.unsave : t.train.save}
          accessibilityState={{ selected: isSaved }}
          onPress={() => savedStore.toggle(card.id)}
          style={{
            minWidth: theme.size.buttonLg,
            height: theme.size.buttonLg,
            paddingHorizontal: theme.space.md,
            borderRadius: theme.radius.md,
            borderWidth: theme.line.thick,
            borderColor: isSaved ? theme.color.primary : theme.color.line,
            backgroundColor: theme.color.surface,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <AppText variant="label" tone={isSaved ? 'primary' : 'default'}>
            {isSaved ? t.actions.saved : t.actions.save}
          </AppText>
        </Pressable>
        <Button
          label={isLast ? t.train.finish : t.train.next}
          size="lg"
          onPress={next}
          style={{ flex: 1 }}
        />
      </Row>
    </Screen>
  );
}

function CloseButton() {
  const theme = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t.train.close}
      onPress={close}
      style={{
        width: theme.size.touch,
        height: theme.size.touch,
        marginLeft: -theme.space.md,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <AppText variant="heading" importantForAccessibility="no" accessibilityElementsHidden>
        ✕
      </AppText>
    </Pressable>
  );
}
