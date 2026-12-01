import { fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import { enabledKinds } from '@/cards';
import { INTRO_SEEN_KEY, PrivacyScreen, WelcomeScreen, hasSeenIntro } from '@/features/test1';
import { requestFromParams } from '@/features/train';
import { buildRound } from '@/features/train/round';
import { storage } from '@/services';
import { t } from '@/text';

beforeEach(async () => {
  await storage.clear();
});

describe('Test1, första minuten', () => {
  it('välkomstsidan har rubrik, text och länk till integritet', async () => {
    await renderRouter({ index: () => <WelcomeScreen />, 'integritet/index': () => null });
    expect(await screen.findByRole('header', { name: t.test1.welcome.title })).toBeTruthy();
    expect(screen.getByText(t.test1.welcome.what)).toBeTruthy();
    expect(screen.getByText(t.test1.welcome.early)).toBeTruthy();
    expect(screen.getByRole('link', { name: t.test1.welcome.privacyLink })).toBeTruthy();
    await fireEvent.press(screen.getByRole('link', { name: t.test1.welcome.privacyLink }));
    expect(screen).toHavePathname('/integritet');
  });

  it('"Testa tre kort" öppnar rundan med typ=intro och sparar att sidan setts', async () => {
    await renderRouter(
      { index: () => <WelcomeScreen />, 'trana/runda': () => null },
      { initialUrl: '/' },
    );
    expect(await hasSeenIntro()).toBe(false);
    await fireEvent.press(await screen.findByRole('button', { name: t.test1.welcome.start }));
    expect(screen).toHavePathname('/trana/runda');
    expect(screen).toHaveSearchParams({ typ: 'intro' });
    expect(await storage.get(INTRO_SEEN_KEY)).toBe(true);
  });

  it('"Hoppa över" går till Hem och sparar att sidan setts', async () => {
    await renderRouter(
      { index: () => null, valkommen: () => <WelcomeScreen /> },
      { initialUrl: '/valkommen' },
    );
    await fireEvent.press(await screen.findByRole('button', { name: t.test1.welcome.skip }));
    expect(screen).toHavePathname('/');
    expect(await hasSeenIntro()).toBe(true);
  });

  it('?typ=intro ger tre granskade kort av olika sort', async () => {
    const request = requestFromParams({ typ: 'intro' }, []);
    expect(request).toEqual({ mode: 'intro' });
    const cards = await buildRound(request);
    expect(cards).toHaveLength(3);
    expect(new Set(cards.map((c) => c.kind)).size).toBe(3);
    for (const c of cards) {
      expect(c.status).toBe('verified');
      expect(enabledKinds()).toContain(c.kind);
    }
  });

  it('integritetssidan säger vad som sparas och hur länge', async () => {
    await renderRouter({ index: () => <PrivacyScreen /> });
    expect(await screen.findByRole('header', { name: t.test1.privacy.title })).toBeTruthy();
    for (const s of t.test1.privacy.sections) {
      expect(screen.getByRole('header', { name: s.heading })).toBeTruthy();
    }
    expect(screen.getByText(/30 juni 2027/)).toBeTruthy();
  });
});
