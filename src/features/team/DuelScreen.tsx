import { useState } from 'react';
import { View } from 'react-native';

import {
  AppText,
  Button,
  Card,
  CardRows,
  FormMessage,
  ListItem,
  Meter,
  MockNotice,
  Screen,
  ScreenHeader,
} from '@/components';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { ChoiceOption } from './components/ChoiceOption';
import { Loading } from './components/Loading';

import { teamService } from './service';
import type { Duel } from './types';
import { useAsync } from '@/lib/async';

type Phase = { kind: 'choose' } | { kind: 'play'; duel: Duel } | { kind: 'result'; duel: Duel };

export function DuelScreen() {
  const theme = useTheme();
  const team = useAsync(() => teamService.getMyTeam(), []);
  const [phase, setPhase] = useState<Phase>({ kind: 'choose' });
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string>();
  const [score, setScore] = useState(0);
  const [error, setError] = useState<string>();

  const start = async (opponentId: string) => {
    const duel = await teamService.startDuel(opponentId);
    setIndex(0);
    setScore(0);
    setSelected(undefined);
    setError(undefined);
    setPhase({ kind: 'play', duel });
  };

  if (phase.kind === 'choose') {
    const opponents = team?.members.filter((m) => !m.isMe) ?? [];
    return (
      <Screen>
        <ScreenHeader title={t.team.duel.title} />
        <MockNotice />
        <AppText variant="heading" accessibilityRole="header">
          {t.team.duel.chooseOpponent}
        </AppText>
        {!team ? (
          <Loading />
        ) : (
          <Card padding="none">
            <CardRows>
              {opponents.map((m) => (
                <ListItem
                  key={m.id}
                  title={m.name}
                  subtitle={t.team.role[m.role]}
                  onPress={() => start(m.id)}
                  accessibilityHint={t.team.duel.chooseHint}
                />
              ))}
            </CardRows>
          </Card>
        )}
      </Screen>
    );
  }

  const { duel } = phase;
  const total = duel.questions.length;

  if (phase.kind === 'result') {
    const verdict =
      score > duel.opponentScore
        ? t.team.duel.won
        : score < duel.opponentScore
          ? t.team.duel.lost
          : t.team.duel.draw;
    return (
      <Screen>
        <ScreenHeader title={t.team.duel.resultTitle} />
        <MockNotice />
        <Card gap={theme.space.md}>
          <AppText variant="title" accessibilityRole="header" accessibilityLiveRegion="polite">
            {verdict}
          </AppText>
          <AppText variant="bodyStrong">{t.team.duel.you(score, total)}</AppText>
          <Meter value={score / total} accessibilityLabel={t.team.duel.you(score, total)} />
          <AppText variant="bodyStrong">
            {t.team.duel.opponent(duel.opponentName, duel.opponentScore, total)}
          </AppText>
          <Meter
            value={duel.opponentScore / total}
            accessibilityLabel={t.team.duel.opponent(duel.opponentName, duel.opponentScore, total)}
          />
        </Card>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: theme.space.sm }}>
          <Button label={t.team.duel.again} onPress={() => setPhase({ kind: 'choose' })} />
          <Button label={t.team.duel.back} variant="secondary" href="/laget" />
        </View>
      </Screen>
    );
  }

  const q = duel.questions[index];
  const last = index === total - 1;
  const progress = t.team.duel.progress(index + 1, total);

  const submit = async () => {
    if (!selected) {
      setError(t.team.duel.pickFirst);
      return;
    }
    const res = await teamService.submitDuelAnswer(duel.id, q.id, selected);
    const next = score + (res.correct ? 1 : 0);
    setScore(next);
    setSelected(undefined);
    setError(undefined);
    if (last) setPhase({ kind: 'result', duel });
    else setIndex(index + 1);
  };

  return (
    <Screen>
      <ScreenHeader title={t.team.duel.title} eyebrow={duel.opponentName} />
      <MockNotice />
      <View style={{ gap: theme.space.sm }}>
        <AppText variant="label" accessibilityLiveRegion="polite" aria-live="polite">
          {progress}
        </AppText>
        <Meter value={(index + 1) / total} accessibilityLabel={progress} />
      </View>
      <AppText variant="feature" accessibilityRole="header">
        {q.text}
      </AppText>
      <View
        accessibilityRole="radiogroup"
        accessibilityLabel={q.text}
        style={{ gap: theme.space.sm }}
      >
        {q.options.map((o) => (
          <ChoiceOption
            key={o.id}
            label={o.label}
            selected={selected === o.id}
            onPress={() => {
              setSelected(o.id);
              setError(undefined);
            }}
          />
        ))}
      </View>
      {error ? <FormMessage text={error} tone="error" /> : null}
      <Button label={last ? t.team.duel.finish : t.team.duel.next} onPress={submit} size="lg" />
    </Screen>
  );
}
