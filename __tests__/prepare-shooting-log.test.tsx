import { act, screen, userEvent } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import { shootingLogStore, validateLogInput } from '@/features/prepare/shootingLog';
import { ShootingLogScreen } from '@/features/prepare/ShootingLogScreen';
import { mockShootingLog } from '@/mock/prepare';
import { t } from '@/text';

const e = t.prepare.log.errors;
const l = t.prepare.log;

afterEach(() => act(() => shootingLogStore.reset()));

describe('Uppskjutning, kontroll av formuläret', () => {
  it('kräver datum, avstånd och skott', () => {
    expect(validateLogInput({ date: '', distance: '', shots: '', note: '' })).toEqual({
      date: e.dateRequired,
      distance: e.distanceRequired,
      shots: e.shotsRequired,
    });
  });

  it('kontrollerar format', () => {
    expect(
      validateLogInput({ date: '2026-02-30', distance: '0', shots: '1.5', note: 'x'.repeat(201) }),
    ).toEqual({
      date: e.dateFormat,
      distance: e.distanceNumber,
      shots: e.shotsNumber,
      note: e.noteLength(200),
    });
  });

  it('godtar rätt ifyllt formulär', () => {
    expect(validateLogInput({ date: '2026-01-03', distance: '10', shots: '2', note: '' })).toEqual(
      {},
    );
  });
});

describe('Uppskjutning, skärmen', () => {
  it('visar fel som går att läsa upp och lägger inte till något', async () => {
    await renderRouter({ index: () => <ShootingLogScreen /> });
    const user = userEvent.setup();
    expect(screen.getByLabelText(l.date)).toBeTruthy();
    expect(screen.getByLabelText(l.distance)).toBeTruthy();
    expect(screen.getByLabelText(l.shots)).toBeTruthy();
    expect(screen.getByLabelText(l.note)).toBeTruthy();

    await user.press(screen.getByRole('button', { name: l.save }));
    expect(screen.getByRole('alert', { name: e.dateRequired })).toBeTruthy();
    expect(screen.getByRole('alert', { name: e.summary })).toBeTruthy();
    expect(screen.getByLabelText(l.date).props.accessibilityHint).toContain(e.dateRequired);
    expect(shootingLogStore.get()).toHaveLength(mockShootingLog.length);
  });

  it('lägger till ett skjuttillfälle', async () => {
    await renderRouter({ index: () => <ShootingLogScreen /> });
    const user = userEvent.setup();
    await user.type(screen.getByLabelText(l.date), '2026-01-05');
    await user.type(screen.getByLabelText(l.distance), '25');
    await user.type(screen.getByLabelText(l.shots), '4');
    await user.press(screen.getByRole('button', { name: l.save }));
    expect(screen.getByRole('alert', { name: l.saved })).toBeTruthy();
    expect(screen.getByText('2026-01-05')).toBeTruthy();
    expect(screen.getByText(l.entrySummary(25, 4))).toBeTruthy();
    expect(shootingLogStore.get()).toHaveLength(mockShootingLog.length + 1);
  });
});
