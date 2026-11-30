import { fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import { PassScreen } from '@/features/pass/PassScreen';
import { mockPass } from '@/mock/pass';
import type { LocationService, PositionResult } from '@/services';
import { t } from '@/text';

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
jest.mock('expo-location', () => ({ Accuracy: { Balanced: 3 } }));

function fakeLocation(result: PositionResult): LocationService {
  return {
    getPermission: async () => 'granted',
    requestPermission: async () => 'granted',
    getCurrentPosition: async () => result,
    watchPosition: async () => () => {},
  };
}

const now = new Date(2026, 11, 21, 12);

describe('På pass', () => {
  it('visar rubriker, soltid med etikett och exempelplats', async () => {
    await renderRouter({
      index: () => <PassScreen now={now} locationService={fakeLocation({ status: 'denied' })} />,
    });
    expect(screen.getByRole('header', { name: t.pass.title })).toBeTruthy();
    expect(screen.getByRole('header', { name: t.pass.sun.heading })).toBeTruthy();
    expect(screen.getByText(t.pass.sun.disclaimer)).toBeTruthy();
    expect(screen.getByText(t.pass.sun.placeholder(mockPass.defaultPlace.name))).toBeTruthy();
    expect(screen.getByRole('link', { name: t.pass.play })).toBeTruthy();
  });

  it('visar position och noggrannhet', async () => {
    await renderRouter({
      index: () => (
        <PassScreen
          now={now}
          locationService={fakeLocation({
            status: 'ok',
            position: { lat: 63.82, lng: 20.26, accuracy: 15.4, timestamp: 0 },
          })}
        />
      ),
    });
    await fireEvent.press(screen.getByRole('button', { name: t.pass.position.show }));
    expect(await screen.findByText(`${t.pass.position.latitude} 63,82000`)).toBeTruthy();
    expect(screen.getByText(t.pass.position.accuracy(15))).toBeTruthy();
    expect(screen.getByText(t.pass.sun.forPosition)).toBeTruthy();
    expect(screen.queryByText(t.pass.sun.placeholder(mockPass.defaultPlace.name))).toBeNull();
  });

  it('förklarar hur platsen slås på när lov nekas', async () => {
    await renderRouter({
      index: () => <PassScreen now={now} locationService={fakeLocation({ status: 'denied' })} />,
    });
    await fireEvent.press(screen.getByRole('button', { name: t.pass.position.show }));
    expect(await screen.findByText(t.pass.position.deniedTitle)).toBeTruthy();
    expect(screen.getByText(t.pass.position.deniedHelp)).toBeTruthy();
  });

  it('väntetimern startar, stoppar och nollställs', async () => {
    let clock = 0;
    await renderRouter({
      index: () => (
        <PassScreen
          now={now}
          clock={() => clock}
          locationService={fakeLocation({ status: 'denied' })}
        />
      ),
    });
    expect(screen.getByText('00:00')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: t.pass.timer.start }));
    clock = 125_000;
    await fireEvent.press(screen.getByRole('button', { name: t.pass.timer.stop }));
    expect(screen.getByText('02:05')).toBeTruthy();
    expect(screen.getByLabelText(`${t.pass.timer.label}: ${t.pass.timer.spoken(2)}`)).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: t.pass.timer.reset }));
    expect(screen.getByText('00:00')).toBeTruthy();
  });
});
