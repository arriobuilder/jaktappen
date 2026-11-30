import { screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import { HomeScreen } from '@/features/home/HomeScreen';
import { mockPackages } from '@/mock/prepare';
import { t } from '@/text';

/** Roller och namn som skärmläsare behöver (WCAG 1.3.1, 4.1.2). */
describe('Tillgänglighet, Hem', () => {
  beforeEach(async () => {
    await renderRouter({ index: () => <HomeScreen now={new Date(2026, 10, 30, 19)} /> });
    await screen.findByText(t.home.dailySpecies.title);
  });

  it('har rubriker', () => {
    expect(screen.getByRole('header', { name: t.greeting.evening })).toBeTruthy();
    expect(screen.getByRole('header', { name: t.home.prepare })).toBeTruthy();
    expect(screen.getByRole('header', { name: t.home.dailySpecies.title })).toBeTruthy();
  });

  it('svarsknappen och länkarna har roll och namn', () => {
    expect(screen.getByRole('link', { name: t.home.answer })).toBeTruthy();
    expect(screen.getByRole('link', { name: t.home.allPackages })).toBeTruthy();
    expect(screen.getByRole('link', { name: t.home.settings })).toBeTruthy();
  });

  it('mätarna har namn och värde', () => {
    const bars = screen.getAllByRole('progressbar');
    expect(bars).toHaveLength(mockPackages.length);
    expect(bars[0].props.accessibilityValue).toMatchObject({ min: 0, max: 100, now: 70 });
    expect(bars[0].props.accessibilityLabel).toContain(mockPackages[0].title);
  });
});
