import { fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import { FEEDBACK_SENT_KEY } from '@/features/test1';
import { HomeScreen } from '@/features/home/HomeScreen';
import { ideasToShow } from '@/features/home/components/IdeasSection';
import { RoundScreen } from '@/features/train';
import { clearTracked, trackedEvents } from '@/features/train/track';
import { storage } from '@/services';
import { t } from '@/text';

/** Länkens namn kommer från innehållet: rubriken först, sedan texten. */
const nameStartingWith = (title: string) =>
  new RegExp(`^${title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`);

// Test1-profilen: feedback på, låtsasdelar och områden av.
jest.mock('@/config/features', () => {
  const actual = jest.requireActual('@/config/features');
  const f = actual.featuresFor('test1');
  return { ...actual, features: f, isEnabled: (k: string) => f[k] };
});

const now = new Date(2026, 10, 30, 9, 0);
const home = t.test1.home;

beforeEach(async () => {
  await storage.clear();
  clearTracked();
});

describe('Test1, Hem', () => {
  it('visar kortet om testversionen, idéerna och inget låtsasinnehåll', async () => {
    await renderRouter({ index: () => <HomeScreen now={now} /> });
    expect(await screen.findByRole('header', { name: home.testTitle })).toBeTruthy();
    expect(screen.getByText(t.home.dailyQuestion)).toBeTruthy();
    expect(await screen.findByRole('link', { name: t.test1.feedbackButton })).toBeTruthy();
    expect(screen.getByRole('link', { name: home.startThree })).toBeTruthy();
    expect(screen.getByRole('header', { name: home.ideasTitle })).toBeTruthy();
    for (const key of ['prepare', 'lookup', 'team', 'pass'] as const) {
      const idea = home.ideas[key];
      expect(screen.getByRole('link', { name: nameStartingWith(idea.title) })).toBeTruthy();
    }
    expect(screen.queryByText(t.mock.notice)).toBeNull();
    expect(screen.queryByText(t.mock.badge)).toBeNull();
    expect(screen.queryByText(/i rad$/)).toBeNull();
  });

  it('visar tack när svaren redan skickats, och går att svara igen', async () => {
    await storage.set(FEEDBACK_SENT_KEY, true);
    await renderRouter({ index: () => <HomeScreen now={now} />, 'feedback/index': () => null });
    expect(await screen.findByText(home.thanks)).toBeTruthy();
    expect(screen.queryByRole('link', { name: t.test1.feedbackButton })).toBeNull();
    await fireEvent.press(screen.getByRole('link', { name: home.sendAgain }));
    expect(screen).toHavePathname('/feedback');
  });

  it('idéer visas bara för områden som är av', () => {
    expect(ideasToShow(() => true)).toEqual([]);
    expect(ideasToShow((k) => k !== 'area.pass').map((i) => i.key)).toEqual(['pass']);
  });

  it('rundan med tre kort slutar med "Berätta vad du tycker" och mäts', async () => {
    await renderRouter({ index: () => <RoundScreen request={{ mode: 'intro' }} /> });
    expect(await screen.findByText(t.train.progress(1, 3))).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: t.train.next }));
    await fireEvent.press(await screen.findByRole('button', { name: t.train.next }));
    await fireEvent.press(await screen.findByRole('button', { name: t.train.finish }));
    expect(await screen.findByRole('header', { name: t.train.summaryTitle })).toBeTruthy();
    expect(screen.getByRole('link', { name: t.test1.feedbackButton })).toBeTruthy();
    expect(screen.getByText(t.test1.intro.summaryLead)).toBeTruthy();

    const names = trackedEvents().map((e) => e.name);
    expect(names).toEqual(['round_started', 'round_completed']);
    expect(trackedEvents()[0].props).toEqual({ mode: 'intro', count: 3 });
    expect(trackedEvents()[1].props).toEqual({ correct: 0, total: 3 });
  });
});
