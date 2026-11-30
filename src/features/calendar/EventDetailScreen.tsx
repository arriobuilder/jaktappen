import { useEffect, useState } from 'react';
import { View } from 'react-native';

import { AppText, Card, MockNotice, Screen, ScreenHeader } from '@/components';
import { track } from '@/services';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { eventTime } from './CalendarScreen';
import { formatDayLong, parseDayKey } from './dates';
import { calendarService as defaultSource } from './service';
import type { CalendarEvent, CalendarSource } from './types';

export function EventDetailScreen({
  id,
  source = defaultSource,
}: {
  id: string;
  source?: CalendarSource;
}) {
  const theme = useTheme();
  const tx = t.pass.calendar;
  const [event, setEvent] = useState<CalendarEvent | null | undefined>(undefined);

  useEffect(() => {
    let alive = true;
    source
      .getEvent(id)
      .then((e) => {
        if (!alive) return;
        setEvent(e);
        if (e) track('calendar_event_opened');
      })
      .catch(() => alive && setEvent(null));
    return () => {
      alive = false;
    };
  }, [id, source]);

  if (event === undefined) {
    return (
      <Screen>
        <ScreenHeader title={tx.detailTitle} />
        <AppText tone="muted">{tx.loading}</AppText>
      </Screen>
    );
  }
  if (event === null) {
    return (
      <Screen>
        <ScreenHeader title={tx.detailTitle} />
        <AppText tone="muted">{tx.notFound}</AppText>
      </Screen>
    );
  }

  const rows = [
    { label: tx.when, value: `${formatDayLong(parseDayKey(event.start))}, ${eventTime(event)}` },
    { label: tx.where, value: event.place },
    { label: tx.about, value: event.description },
  ];

  return (
    <Screen>
      <ScreenHeader title={event.title} eyebrow={tx.title} />
      {event.mock && <MockNotice text={tx.mockNotice} />}
      <Card gap={theme.space.lg}>
        {rows.map((r) => (
          <View key={r.label} style={{ gap: theme.space.xxs }}>
            <AppText variant="eyebrow" tone="muted">
              {r.label}
            </AppText>
            <AppText>{r.value}</AppText>
          </View>
        ))}
      </Card>
    </Screen>
  );
}
