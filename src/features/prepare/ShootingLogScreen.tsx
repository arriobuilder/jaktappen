import { useState } from 'react';
import { View } from 'react-native';

import {
  AppText,
  Button,
  Card,
  CardRows,
  ListItem,
  MockBadge,
  MockNotice,
  Screen,
  ScreenHeader,
  SectionHeader,
  TextField,
} from '@/components';
import { t } from '@/text';
import { useTheme } from '@/theme';

import {
  shootingLogStore,
  useShootingLog,
  validateLogInput,
  type LogErrors,
  type LogInput,
} from './shootingLog';

const emptyInput: LogInput = { date: '', distance: '', shots: '', note: '' };

export function ShootingLogScreen() {
  const theme = useTheme();
  const l = t.prepare.log;
  const entries = useShootingLog();
  const [input, setInput] = useState<LogInput>(emptyInput);
  const [errors, setErrors] = useState<LogErrors>({});
  const [status, setStatus] = useState<string>();

  const field = (key: keyof LogInput) => ({
    value: input[key],
    error: errors[key],
    onChangeText: (v: string) => {
      setInput((s) => ({ ...s, [key]: v }));
      setStatus(undefined);
    },
  });

  const submit = () => {
    const found = validateLogInput(input);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus(l.errors.summary);
      return;
    }
    shootingLogStore.add(input);
    setInput(emptyInput);
    setStatus(l.saved);
  };

  return (
    <Screen>
      <ScreenHeader title={l.title} eyebrow={l.eyebrow} />
      <MockNotice />

      <View style={{ gap: theme.space.md }}>
        <SectionHeader title={l.add} />
        <Card gap={theme.space.lg}>
          <TextField label={l.date} hint={l.dateHint} {...field('date')} />
          <TextField label={l.distance} keyboardType="number-pad" {...field('distance')} />
          <TextField label={l.shots} keyboardType="number-pad" {...field('shots')} />
          <TextField label={l.note} multiline {...field('note')} />
          {status ? (
            <AppText
              variant="label"
              tone={status === l.saved ? 'primary' : 'signal'}
              accessibilityRole="alert"
              accessibilityLiveRegion="polite"
            >
              {status}
            </AppText>
          ) : null}
          <Button label={l.save} onPress={submit} style={{ alignSelf: 'flex-start' }} />
        </Card>
      </View>

      <View style={{ gap: theme.space.md }}>
        <SectionHeader title={l.entries} />
        {entries.length === 0 ? (
          <AppText tone="muted">{l.empty}</AppText>
        ) : (
          <Card padding="none">
            <CardRows>
              {entries.map((e) => (
                <ListItem
                  key={e.id}
                  title={l.entryTitle(e.date)}
                  subtitle={e.note}
                  meta={l.entrySummary(e.distance, e.shots)}
                  trailing={e.id.startsWith('logg-') ? <MockBadge /> : undefined}
                />
              ))}
            </CardRows>
          </Card>
        )}
      </View>
    </Screen>
  );
}
