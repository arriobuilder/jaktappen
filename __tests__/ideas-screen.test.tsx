import AsyncStorage from '@react-native-async-storage/async-storage';
import { fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import { IdeaScreen, ideaList, voteKey } from '@/features/ideas';
import { analytics, storage, test1 } from '@/services';
import { t } from '@/text';

describe('Idéskärmen', () => {
  let vote: jest.SpyInstance;

  beforeEach(async () => {
    await AsyncStorage.clear();
    analytics.clearBuffer();
    vote = jest.spyOn(test1, 'voteIdea').mockResolvedValue();
  });

  afterEach(() => vote.mockRestore());

  it.each(ideaList.map((i) => i.area))('visar idén för %s', async (area) => {
    const text = t.ideas.areas[area];
    await renderRouter({ index: () => <IdeaScreen area={area} /> });

    expect(screen.getByRole('header', { name: text.title })).toBeTruthy();
    expect(screen.getByText(t.ideas.badge)).toBeTruthy();
    expect(screen.getByText(text.intro)).toBeTruthy();
    for (const p of text.points) expect(screen.getByText(p)).toBeTruthy();
    expect(screen.getByText(t.ideas.note)).toBeTruthy();
    expect(screen.getByRole('header', { name: t.ideas.question })).toBeTruthy();
    expect(screen.getByLabelText(t.ideas.question).props.accessibilityRole).toBe('radiogroup');
    expect(screen.getAllByRole('radio')).toHaveLength(3);

    const viewed = analytics.getBuffer().filter((e) => e.name === 'idea_viewed');
    expect(viewed).toHaveLength(1);
    expect(viewed[0].props).toEqual({ area });
  });

  it('skickar rösten, bekräftar och sparar svaret', async () => {
    await renderRouter({ index: () => <IdeaScreen area="team" /> });

    await fireEvent.press(screen.getByRole('radio', { name: t.ideas.options.kanske }));

    expect(await screen.findByText(t.ideas.saved)).toBeTruthy();
    expect(vote).toHaveBeenCalledWith('team', 'kanske');
    expect(screen.getByRole('radio', { name: t.ideas.options.kanske, checked: true })).toBeTruthy();
    expect(screen.getByRole('radio', { name: t.ideas.options.ja, checked: false })).toBeTruthy();
    expect(await storage.get(voteKey('team'))).toBe('kanske');
    expect(analytics.getBuffer().find((e) => e.name === 'idea_voted')?.props).toEqual({
      area: 'team',
      vote: 'kanske',
    });
  });

  it('visar fel och skickar igen', async () => {
    vote.mockRejectedValueOnce(new Error('nät'));
    await renderRouter({ index: () => <IdeaScreen area="lookup" /> });

    await fireEvent.press(screen.getByRole('radio', { name: t.ideas.options.ja }));
    expect(await screen.findByRole('alert', { name: t.ideas.error })).toBeTruthy();
    expect(await storage.get(voteKey('lookup'))).toBeNull();

    await fireEvent.press(screen.getByRole('button', { name: t.ideas.retry }));
    expect(await screen.findByText(t.ideas.saved)).toBeTruthy();
    expect(screen.queryByRole('alert')).toBeNull();
    expect(vote).toHaveBeenCalledTimes(2);
    expect(vote).toHaveBeenLastCalledWith('lookup', 'ja');
  });

  it('visar ett sparat svar när man kommer tillbaka, och svaret kan ändras', async () => {
    await storage.set(voteKey('prepare'), 'nej');
    await renderRouter({ index: () => <IdeaScreen area="prepare" /> });

    expect(
      await screen.findByText(t.ideas.earlier(t.ideas.options.nej.toLowerCase())),
    ).toBeTruthy();
    expect(screen.getByRole('radio', { name: t.ideas.options.nej, checked: true })).toBeTruthy();

    await fireEvent.press(screen.getByRole('radio', { name: t.ideas.options.ja }));
    expect(await screen.findByText(t.ideas.saved)).toBeTruthy();
    expect(vote).toHaveBeenCalledWith('prepare', 'ja');
    expect(await storage.get(voteKey('prepare'))).toBe('ja');
  });
});
