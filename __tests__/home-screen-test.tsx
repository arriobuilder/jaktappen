import { screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import { HomeScreen } from '@/features/home/HomeScreen';
import { mockHome } from '@/mock/home';
import { t } from '@/text';

const evening = new Date(2026, 10, 30, 19, 0);

describe('Hem', () => {
  it('visar hälsning, dagens fråga och paketen', async () => {
    await renderRouter({ index: () => <HomeScreen now={evening} /> });

    expect(screen.getByText(t.greeting.evening)).toBeTruthy();
    expect(screen.getByText(t.home.dailyQuestion)).toBeTruthy();
    expect(screen.getByText(mockHome.dailyQuestion.text)).toBeTruthy();
    for (const p of mockHome.packages) {
      expect(screen.getByText(p.title)).toBeTruthy();
    }
    expect(screen.getByText(t.home.ready(70))).toBeTruthy();
    expect(screen.getByText(t.home.notStarted)).toBeTruthy();
  });
});
