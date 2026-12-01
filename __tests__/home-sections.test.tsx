import { screen, userEvent } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import { content } from '@/content';
import { getDailyQuestion, getDailySpecies } from '@/features/home/data';
import { HomeScreen } from '@/features/home/HomeScreen';
import { mockHome } from '@/mock/home';
import { t } from '@/text';

/** Länkens namn kommer från innehållet: rubriken först, sedan texten. */
const nameStartingWith = (title: string) =>
  new RegExp(`^${title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`);

const now = new Date(2026, 10, 30, 9, 0);

describe('Hem, avsnitt', () => {
  it('data för Hem hämtas asynkront', async () => {
    // Dagens fråga är ett granskat kort från innehållstjänsten.
    const card = await content.getDailyQuestion(now);
    expect(card?.status).toBe('verified');
    await expect(getDailyQuestion(now)).resolves.toMatchObject({
      id: card?.id,
      text: card?.prompt,
    });
    await expect(getDailySpecies(now)).resolves.toEqual(mockHome.dailySpecies);
  });

  it('visar dagens art med bildplats och "Text saknas"', async () => {
    await renderRouter({ index: () => <HomeScreen now={now} /> });
    expect(await screen.findByText(t.home.dailySpecies.title)).toBeTruthy();
    expect(screen.getByText(mockHome.dailySpecies.name)).toBeTruthy();
    expect(screen.getByText(t.home.dailySpecies.textMissing)).toBeTruthy();
    expect(
      screen.getByRole('image', {
        name: t.home.dailySpecies.imageLabel(mockHome.dailySpecies.name),
      }),
    ).toBeTruthy();
    expect(screen.getAllByText(t.mock.badge).length).toBeGreaterThan(0);
  });

  it('har rutor till Nytt i år, Året runt, På pass och Jaktkalender', async () => {
    await renderRouter({ index: () => <HomeScreen now={now} /> });
    const tiles = t.home.tiles;
    for (const tile of [tiles.newThisYear, tiles.yearRound, tiles.pass, tiles.calendar]) {
      expect(screen.getByRole('link', { name: nameStartingWith(tile.title) })).toBeTruthy();
    }
    expect(screen.getByText(t.mock.notice)).toBeTruthy();
  });

  it('rutan Nytt i år leder till /infor/nytt', async () => {
    await renderRouter(
      {
        index: () => <HomeScreen now={now} />,
        'infor/nytt': () => null,
      },
      { initialUrl: '/' },
    );
    const user = userEvent.setup();
    const tile = t.home.tiles.newThisYear;
    await user.press(screen.getByRole('link', { name: nameStartingWith(tile.title) }));
    expect(screen).toHavePathname('/infor/nytt');
  });
});
