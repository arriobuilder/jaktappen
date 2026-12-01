import { screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import { content } from '@/content';
import { HomeScreen } from '@/features/home/HomeScreen';
import { mockPackages } from '@/mock/prepare';
import { t } from '@/text';

const evening = new Date(2026, 10, 30, 19, 0);

describe('Hem', () => {
  it('visar hälsning, dagens fråga och paketen', async () => {
    await renderRouter({ index: () => <HomeScreen now={evening} /> });

    expect(screen.getByText(t.greeting.evening)).toBeTruthy();
    expect(screen.getByText(t.home.dailyQuestion)).toBeTruthy();
    const card = await content.getDailyQuestion(evening);
    expect(await screen.findByText(card!.prompt)).toBeTruthy();
    for (const p of mockPackages) {
      expect(screen.getByText(p.title)).toBeTruthy();
    }
    expect(screen.getByText(t.home.ready(70))).toBeTruthy();
    expect(screen.getByText(t.home.notStarted)).toBeTruthy();
  });
});
