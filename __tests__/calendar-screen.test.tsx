import { fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import { CalendarScreen } from '@/features/calendar/CalendarScreen';
import { formatDayLong, formatMonth, monthGrid } from '@/features/calendar/dates';
import { EventDetailScreen } from '@/features/calendar/EventDetailScreen';
import { createMockCalendarSource } from '@/features/calendar/service';
import { t } from '@/text';

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
jest.mock('expo-location', () => ({ Accuracy: { Balanced: 3 } }));

const tx = t.pass.calendar;
const now = new Date(2026, 11, 1, 10);

describe('Kalenderns datum', () => {
  it('december 2026 börjar på tisdag och har fem veckorader', () => {
    const rows = monthGrid(2026, 11);
    expect(rows).toHaveLength(5);
    expect(rows[0][0]).toBeNull();
    expect(rows[0][1]?.getDate()).toBe(1);
    expect(rows.flat().filter(Boolean)).toHaveLength(31);
  });

  it('låtsaskällan ger påhittade händelser utan riktiga jakttider', async () => {
    const events = await createMockCalendarSource().getEventsForMonth(2026, 11);
    expect(events.length).toBeGreaterThan(0);
    for (const e of events) {
      expect(e.mock).toBe(true);
      expect(e.title).toMatch(/^Exempel/);
    }
  });
});

describe('Jaktkalender', () => {
  it('visar månad, dagar med namn och händelser för vald dag', async () => {
    await renderRouter({ index: () => <CalendarScreen now={now} /> });
    expect(screen.getByRole('header', { name: tx.title })).toBeTruthy();
    expect(screen.getByRole('header', { name: formatMonth(2026, 11) })).toBeTruthy();
    expect(screen.getByText(tx.mockNotice)).toBeTruthy();

    const day3 = new Date(2026, 11, 3);
    const label = tx.dayLabel(formatDayLong(day3), 1, false, false);
    const button = await screen.findByRole('button', { name: label });
    expect(label).toContain('1 händelse');

    // I dag är vald från start och har inga händelser.
    expect(screen.getByText(tx.noEvents)).toBeTruthy();

    await fireEvent.press(button);
    expect(screen.getByText('Exempelhändelse: lagmöte')).toBeTruthy();
    expect(screen.getByRole('link', { name: /lagmöte/ })).toBeTruthy();
  });

  it('dag med två händelser', async () => {
    await renderRouter({ index: () => <CalendarScreen now={now} /> });
    const day12 = new Date(2026, 11, 12);
    await fireEvent.press(
      await screen.findByRole('button', {
        name: tx.dayLabel(formatDayLong(day12), 2, false, false),
      }),
    );
    expect(screen.getByText('Exempel: skyttedag')).toBeTruthy();
    expect(screen.getByText('Exempel: arbetsdag vid tornen')).toBeTruthy();
  });

  it('byter månad', async () => {
    await renderRouter({ index: () => <CalendarScreen now={now} /> });
    await fireEvent.press(screen.getByRole('button', { name: tx.nextMonth }));
    expect(screen.getByRole('header', { name: formatMonth(2027, 0) })).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: tx.previousMonth }));
    await fireEvent.press(screen.getByRole('button', { name: tx.previousMonth }));
    expect(screen.getByRole('header', { name: formatMonth(2026, 10) })).toBeTruthy();
  });

  it('visar en händelse', async () => {
    await renderRouter({ index: () => <EventDetailScreen id="2026-12-lagmote" /> });
    expect(await screen.findByRole('header', { name: 'Exempelhändelse: lagmöte' })).toBeTruthy();
    expect(screen.getByText('Exempelstugan')).toBeTruthy();
    expect(screen.getByText(`${formatDayLong(new Date(2026, 11, 3))}, 19:00–20:30`)).toBeTruthy();
  });

  it('okänd händelse', async () => {
    await renderRouter({ index: () => <EventDetailScreen id="finns-inte" /> });
    expect(await screen.findByText(tx.notFound)).toBeTruthy();
  });
});
