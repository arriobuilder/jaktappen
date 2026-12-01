import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, View } from 'react-native';

import {
  AppText,
  Badge,
  Button,
  Card,
  CardRows,
  FormMessage,
  Screen,
  ScreenHeader,
} from '@/components';
import {
  storage as defaultStorage,
  test1,
  track,
  type Answer3,
  type IdeaArea,
  type StorageService,
} from '@/services';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { IdeaOption } from './IdeaOption';
import { getIdea, voteKey } from './ideas';

const answers: readonly Answer3[] = ['ja', 'kanske', 'nej'];

type Status = 'idle' | 'sending' | 'saved' | 'error';

function announce(text: string) {
  try {
    AccessibilityInfo.announceForAccessibility(text);
  } catch {
    // Saknas på vissa plattformar. Webben använder aria-live.
  }
}

/**
 * Idéskärm i stället för ett område som inte är byggt än. Beskriver idén och frågar
 * om man skulle använda den. Svaret skickas anonymt och sparas i telefonen.
 */
export function IdeaScreen({
  area,
  storage = defaultStorage,
}: {
  area: IdeaArea;
  storage?: StorageService;
}) {
  const theme = useTheme();
  const idea = getIdea(area);
  const text = t.ideas.areas[idea.text];

  const [vote, setVote] = useState<Answer3 | null>(null);
  const [saved, setSaved] = useState<Answer3 | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const mounted = useRef(true);
  const viewed = useRef(false);

  useEffect(() => {
    mounted.current = true;
    if (!viewed.current) {
      viewed.current = true;
      track('idea_viewed', { area });
    }
    storage
      .get<Answer3>(voteKey(area))
      .then((v) => {
        if (!mounted.current || !v || !answers.includes(v)) return;
        setSaved(v);
        setVote((cur) => cur ?? v);
      })
      .catch(() => {});
    return () => {
      mounted.current = false;
    };
  }, [area, storage]);

  async function send(v: Answer3) {
    setVote(v);
    setStatus('sending');
    track('idea_voted', { area, vote: v });
    try {
      await test1.voteIdea(area, v);
      await storage.set(voteKey(area), v).catch(() => {});
      if (!mounted.current) return;
      setSaved(v);
      setStatus('saved');
      announce(t.ideas.saved);
    } catch {
      if (!mounted.current) return;
      setStatus('error');
      announce(t.ideas.error);
    }
  }

  const sending = status === 'sending';

  return (
    <Screen>
      <View style={{ gap: theme.space.sm }}>
        <Badge label={t.ideas.badge} tone="primary" />
        {idea.back ? (
          <ScreenHeader title={text.title} />
        ) : (
          <AppText variant="display" accessibilityRole="header">
            {text.title}
          </AppText>
        )}
      </View>

      <View style={{ gap: theme.space.md }}>
        <AppText variant="bodyStrong">{text.intro}</AppText>
        <Card padding="none">
          <View accessibilityLabel={t.ideas.listLabel} role="list">
            <CardRows>
              {text.points.map((p) => (
                <View key={p} role="listitem">
                  <AppText>{p}</AppText>
                </View>
              ))}
            </CardRows>
          </View>
        </Card>
        <AppText tone="muted">{t.ideas.note}</AppText>
      </View>

      <View style={{ gap: theme.space.md }}>
        <AppText variant="heading" accessibilityRole="header">
          {t.ideas.question}
        </AppText>
        <View
          accessibilityRole="radiogroup"
          accessibilityLabel={t.ideas.question}
          style={{ gap: theme.space.sm }}
        >
          {answers.map((a) => (
            <IdeaOption
              key={a}
              label={t.ideas.options[a]}
              selected={vote === a}
              disabled={sending}
              onPress={() => send(a)}
            />
          ))}
        </View>

        {status === 'sending' && <FormMessage text={t.ideas.sending} />}
        {status === 'saved' && <FormMessage text={t.ideas.saved} />}
        {status === 'idle' && saved && (
          <AppText tone="muted">{t.ideas.earlier(t.ideas.options[saved].toLowerCase())}</AppText>
        )}
        {status === 'error' && vote && (
          <View style={{ gap: theme.space.md }}>
            <FormMessage text={t.ideas.error} tone="error" />
            <Button label={t.ideas.retry} variant="secondary" onPress={() => send(vote)} />
          </View>
        )}
      </View>
    </Screen>
  );
}
