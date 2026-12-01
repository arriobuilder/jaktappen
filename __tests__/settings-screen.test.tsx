import { fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import { features } from '@/config/features';
import { SettingsScreen } from '@/features/settings/SettingsScreen';
import { analytics } from '@/services';
import { createIdentityService } from '@/services/identity/identity';
import { createMemoryBackend, createStorage } from '@/services/storage/storage';
import { t } from '@/text';

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
jest.mock('expo-location', () => ({ Accuracy: { Balanced: 3 } }));
jest.mock('expo-clipboard', () => ({ setStringAsync: jest.fn(async () => true) }));

const tx = t.pass.settings;

function setup() {
  const storageService = createStorage(createMemoryBackend());
  let n = 0;
  const identityService = createIdentityService(storageService, () => `anon-${++n}`);
  return { storageService, identityService };
}

describe('Inställningar', () => {
  it('visar id, version och funktioner', async () => {
    const deps = setup();
    await renderRouter({ index: () => <SettingsScreen {...deps} /> });
    expect(screen.getByRole('header', { name: tx.title })).toBeTruthy();
    expect(await screen.findByText('anon-1')).toBeTruthy();
    expect(screen.getByText(/^Version /)).toBeTruthy();
    for (const key of Object.keys(features)) {
      expect(screen.getByText(key)).toBeTruthy();
    }
    expect(screen.getByLabelText(tx.features.row('pass.screen', true))).toBeTruthy();
    expect(screen.getByText(tx.about.font)).toBeTruthy();
    expect(screen.getByRole('link', { name: tx.about.accessibility })).toBeTruthy();
  });

  it('rensar lokal data först efter bekräftelse', async () => {
    const deps = setup();
    await deps.storageService.set('annat', 1);
    await renderRouter({ index: () => <SettingsScreen {...deps} /> });
    await screen.findByText('anon-1');

    await fireEvent.press(screen.getByRole('button', { name: tx.data.clear }));
    await fireEvent.press(screen.getByRole('button', { name: tx.data.cancel }));
    expect(await deps.storageService.get('annat')).toBe(1);

    await fireEvent.press(screen.getByRole('button', { name: tx.data.clear }));
    await fireEvent.press(screen.getByRole('button', { name: tx.data.confirm }));
    expect(await screen.findByText(tx.data.cleared)).toBeTruthy();
    expect(await screen.findByText('anon-2')).toBeTruthy();
    expect(await deps.storageService.get('annat')).toBeNull();
  });

  it('utvecklarmenyn visar mätningen i minnet', async () => {
    analytics.clearBuffer();
    analytics.track('screen_view', { screen: 'test' });
    await renderRouter({ index: () => <SettingsScreen {...setup()} /> });
    expect(screen.getByRole('header', { name: tx.dev.heading })).toBeTruthy();
    expect(screen.getByText('screen_view')).toBeTruthy();
  });
});
