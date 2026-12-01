import { useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';

import {
  AppText,
  Button,
  Card,
  CardRows,
  ListItem,
  MockNotice,
  Row,
  Screen,
  ScreenHeader,
} from '@/components';
import { isEnabled } from '@/config/features';
import { track } from '@/services';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { addMonths, dayKey, formatDayLong, formatMonth, parseDayKey, timeOf } from './dates';
import { MonthGrid } from './MonthGrid';
import { calendarService as defaultSource, groupByDay } from './service';
import type { CalendarEvent, CalendarSource } from './types';

export function eventTime(e: CalendarEvent) {
  if (e.allDay) return t.pass.calendar.allDay;
  const from = timeOf(e.start);
  return e.end ? t.pass.calendar.timeRange(from, timeOf(e.end)) : from;
}

export function CalendarScreen({
  now = new Date(),
  source = defaultSource,
}: {
  now?: Date;
  source?: CalendarSource;
}) {
  const theme = useTheme();
  const tx = t.pass.calendar;
  const todayKey = dayKey(now);
  const [ym, setYm] = useState({ year: now.getFullYear(), month: now.getMonth() });
  const [selectedKey, setSelectedKey] = useState(todayKey);
  const monthKey = `${ym.year}-${ym.month}`;
  const [loaded, setLoaded] = useState<{
    key: string;
    events: CalendarEvent[];
    failed: boolean;
  } | null>(null);

  useEffect(() => {
    let alive = true;
    source
      .getEventsForMonth(ym.year, ym.month)
      .then((list) => alive && setLoaded({ key: monthKey, events: list, failed: false }))
      .catch(() => alive && setLoaded({ key: monthKey, events: [], failed: true }));
    return () => {
      alive = false;
    };
  }, [source, ym.year, ym.month, monthKey]);

  const current = loaded?.key === monthKey ? loaded : null;
  const events = current ? current.events : null;
  const failed = current?.failed ?? false;

  const byDay = useMemo(() => groupByDay(events ?? []), [events]);
  const counts = useMemo(
    () => Object.fromEntries(Object.entries(byDay).map(([k, v]) => [k, v.length])),
    [byDay],
  );

  if (!isEnabled('calendar.screen')) {
    return (
      <Screen>
        <ScreenHeader title={tx.title} />
        <AppText tone="muted">{tx.disabled}</AppText>
      </Screen>
    );
  }

  function changeMonth(delta: number) {
    const next = addMonths(ym.year, ym.month, delta);
    setYm(next);
    const first = new Date(next.year, next.month, 1);
    const isCurrent = next.year === now.getFullYear() && next.month === now.getMonth();
    setSelectedKey(isCurrent ? todayKey : dayKey(first));
    track('calendar_month_changed', { delta });
  }

  const selectedDate = parseDayKey(selectedKey);
  const dayEvents = byDay[selectedKey] ?? [];

  return (
    <Screen>
      <ScreenHeader title={tx.title} eyebrow={tx.eyebrow} />
      <MockNotice text={tx.mockNotice} />

      <Card gap={theme.space.md}>
        <Row justify="space-between">
          <Button
            label="←"
            accessibilityLabel={tx.previousMonth}
            variant="secondary"
            onPress={() => changeMonth(-1)}
            style={{ minWidth: theme.size.touch, minHeight: theme.size.touch }}
          />
          <View accessibilityLiveRegion="polite" aria-live="polite">
            <AppText variant="heading" accessibilityRole="header">
              {formatMonth(ym.year, ym.month)}
            </AppText>
          </View>
          <Button
            label="→"
            accessibilityLabel={tx.nextMonth}
            variant="secondary"
            onPress={() => changeMonth(1)}
            style={{ minWidth: theme.size.touch, minHeight: theme.size.touch }}
          />
        </Row>
        <MonthGrid
          year={ym.year}
          month={ym.month}
          counts={counts}
          selectedKey={selectedKey}
          todayKey={todayKey}
          onSelect={(key) => {
            setSelectedKey(key);
            track('calendar_day_selected');
          }}
        />
      </Card>

      <View style={{ gap: theme.space.md }}>
        <AppText variant="heading" accessibilityRole="header">
          {tx.eventsFor(formatDayLong(selectedDate))}
        </AppText>
        <View accessibilityLiveRegion="polite" aria-live="polite">
          {failed ? (
            <AppText tone="muted">{tx.error}</AppText>
          ) : events == null ? (
            <AppText tone="muted">{tx.loading}</AppText>
          ) : dayEvents.length === 0 ? (
            <AppText tone="muted">{tx.noEvents}</AppText>
          ) : (
            <Card padding="none">
              <CardRows>
                {dayEvents.map((e) => (
                  <ListItem
                    key={e.id}
                    title={e.title}
                    subtitle={e.place}
                    meta={eventTime(e)}
                    href={{ pathname: '/kalender/[id]', params: { id: e.id } }}
                  />
                ))}
              </CardRows>
            </Card>
          )}
        </View>
      </View>
    </Screen>
  );
}
