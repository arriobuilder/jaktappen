import type { Href } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import {
  AppText,
  Badge,
  Button,
  Card,
  CardRows,
  FormMessage,
  ListItem,
  MockBadge,
  MockNotice,
  Row,
  Screen,
  TextField,
} from '@/components';
import { isEnabled, type FeatureKey } from '@/config/features';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { Loading } from './components/Loading';
import { teamService } from './service';
import { useAsync } from '@/lib/async';

/** Lagkoden: sex bokstäver eller siffror. Returnerar felmeddelande eller null. */
export function validateJoinCode(code: string): string | null {
  const c = code.trim();
  if (!c) return t.team.join.errorEmpty;
  if (!/^[A-Za-z0-9]{6}$/.test(c)) return t.team.join.errorFormat;
  return null;
}

const sections: { key: keyof typeof t.team.links; href: Href; flag?: FeatureKey }[] = [
  { key: 'duel', href: '/laget/duell', flag: 'team.duel' },
  { key: 'leaderboard', href: '/laget/topplista', flag: 'team.leaderboard' },
  { key: 'packages', href: '/laget/paket', flag: 'team.leaderPackages' },
  { key: 'news', href: '/laget/nytt', flag: 'team.news' },
  { key: 'invite', href: '/laget/bjud-in' },
];

export function TeamScreen() {
  const theme = useTheme();
  const team = useAsync(() => teamService.getMyTeam(), []);
  const [code, setCode] = useState('');
  const [error, setError] = useState<string>();
  const [message, setMessage] = useState<string>();

  const join = () => {
    const err = validateJoinCode(code);
    setError(err ?? undefined);
    setMessage(err ? undefined : t.team.join.joined(code.trim().toUpperCase()));
  };

  const visible = sections.filter((s) => !s.flag || isEnabled(s.flag));

  return (
    <Screen>
      <View>
        <AppText variant="eyebrow" tone="muted">
          {t.team.eyebrow}
        </AppText>
        <AppText variant="display" accessibilityRole="header">
          {t.team.title}
        </AppText>
      </View>
      <MockNotice />

      <View style={{ gap: theme.space.md }}>
        <AppText variant="heading" accessibilityRole="header">
          {t.team.myTeam}
        </AppText>
        {!team ? (
          <Loading />
        ) : (
          <Card padding="none">
            <CardRows>
              <Row justify="space-between">
                <View style={{ flex: 1 }}>
                  <AppText variant="itemTitle">{team.name}</AppText>
                  <AppText tone="muted">{t.team.memberCount(team.members.length)}</AppText>
                </View>
                <MockBadge />
              </Row>
              {team.members.map((m) => (
                <ListItem
                  key={m.id}
                  title={m.name}
                  subtitle={t.team.role[m.role]}
                  trailing={m.isMe ? <Badge label={t.team.you} tone="primary" /> : undefined}
                />
              ))}
            </CardRows>
          </Card>
        )}
      </View>

      <View style={{ gap: theme.space.md }}>
        <AppText variant="heading" accessibilityRole="header">
          {t.team.sections}
        </AppText>
        <Card padding="none">
          <CardRows>
            {visible.map((s) => (
              <ListItem
                key={s.key}
                title={t.team.links[s.key].title}
                subtitle={t.team.links[s.key].subtitle}
                href={s.href}
                trailing={
                  <AppText tone="primary" aria-hidden>
                    →
                  </AppText>
                }
              />
            ))}
          </CardRows>
        </Card>
      </View>

      <Card gap={theme.space.md}>
        <AppText variant="heading" accessibilityRole="header">
          {t.team.join.heading}
        </AppText>
        <AppText tone="muted">{t.team.join.text}</AppText>
        <TextField
          label={t.team.join.label}
          value={code}
          onChangeText={(v) => {
            setCode(v);
            if (error) setError(undefined);
          }}
          placeholder={t.team.join.placeholder}
          autoCapitalize="characters"
          error={error}
        />
        {message ? <FormMessage text={message} /> : null}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: theme.space.sm }}>
          <Button label={t.team.join.join} onPress={join} />
          <Button
            label={t.team.join.create}
            variant="secondary"
            onPress={() => {
              setError(undefined);
              setMessage(t.team.join.created);
            }}
          />
        </View>
      </Card>
    </Screen>
  );
}
