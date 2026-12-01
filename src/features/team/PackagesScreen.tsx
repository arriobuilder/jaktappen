import { useState } from 'react';
import { View } from 'react-native';

import {
  AppText,
  Button,
  Card,
  CardRows,
  Chip,
  ChipRow,
  EmptyState,
  FormMessage,
  ListItem,
  MockBadge,
  MockNotice,
  Screen,
  ScreenHeader,
  TextField,
} from '@/components';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { Loading } from './components/Loading';

import { teamService } from './service';
import type { SentPackage } from './types';
import { useAsync } from '@/lib/async';

/** Datum som ÅÅÅÅ-MM-DD och ett giltigt datum. */
export function isValidDate(s: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

export function PackagesScreen() {
  const theme = useTheme();
  const [version, setVersion] = useState(0);
  const data = useAsync(() => teamService.getLeaderPackages(), [version]);
  const [packageId, setPackageId] = useState<string>();
  const [message, setMessage] = useState('');
  const [date, setDate] = useState('');
  const [errors, setErrors] = useState<{ pkg?: string; date?: string }>({});
  const [confirmed, setConfirmed] = useState<SentPackage>();

  const send = async () => {
    const next = {
      pkg: packageId ? undefined : t.team.packages.errorPackage,
      date: isValidDate(date.trim()) ? undefined : t.team.packages.errorDate,
    };
    setErrors(next);
    if (next.pkg || next.date || !packageId) return;
    const sent = await teamService.sendPackage({ packageId, message, date: date.trim() });
    setConfirmed(sent);
    setVersion((v) => v + 1);
  };

  const reset = () => {
    setConfirmed(undefined);
    setPackageId(undefined);
    setMessage('');
    setDate('');
    setErrors({});
  };

  return (
    <Screen>
      <ScreenHeader title={t.team.packages.title} />
      <MockNotice />
      <AppText tone="muted">{t.team.packages.intro}</AppText>

      {confirmed ? (
        <Card gap={theme.space.md}>
          <AppText
            variant="heading"
            accessibilityRole="header"
            accessibilityLiveRegion="polite"
            aria-live="polite"
          >
            {t.team.packages.confirmTitle}
          </AppText>
          <AppText>{t.team.packages.confirmText(confirmed.title, confirmed.date)}</AppText>
          <Button label={t.team.packages.sendAnother} variant="secondary" onPress={reset} />
        </Card>
      ) : (
        <Card gap={theme.space.lg}>
          <AppText variant="heading" accessibilityRole="header">
            {t.team.packages.send}
          </AppText>
          <View style={{ gap: theme.space.sm }}>
            <AppText variant="label">{t.team.packages.choose}</AppText>
            {!data ? (
              <Loading />
            ) : (
              <ChipRow>
                {data.options.map((o) => (
                  <Chip
                    key={o.id}
                    label={o.title}
                    selected={packageId === o.id}
                    onPress={() => {
                      setPackageId(o.id);
                      setErrors((e) => ({ ...e, pkg: undefined }));
                    }}
                  />
                ))}
              </ChipRow>
            )}
            {errors.pkg ? <FormMessage text={errors.pkg} tone="error" /> : null}
          </View>
          <TextField
            label={t.team.packages.message}
            value={message}
            onChangeText={setMessage}
            placeholder={t.team.packages.messagePlaceholder}
            multiline
          />
          <TextField
            label={t.team.packages.date}
            value={date}
            onChangeText={setDate}
            placeholder={t.team.packages.datePlaceholder}
            keyboardType="numbers-and-punctuation"
            error={errors.date}
          />
          <Button label={t.team.packages.send} onPress={send} />
        </Card>
      )}

      <View style={{ gap: theme.space.md }}>
        <AppText variant="heading" accessibilityRole="header">
          {t.team.packages.sent}
        </AppText>
        {!data ? (
          <Loading />
        ) : data.sent.length === 0 ? (
          <EmptyState title={t.team.packages.none} />
        ) : (
          <Card padding="none">
            <CardRows>
              {data.sent.map((s) => (
                <ListItem
                  key={s.id}
                  title={s.title}
                  subtitle={t.team.packages.sentMeta(s.date, s.recipients)}
                  trailing={<MockBadge />}
                />
              ))}
            </CardRows>
          </Card>
        )}
      </View>
    </Screen>
  );
}
