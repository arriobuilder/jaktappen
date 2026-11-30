import { fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import { DuelScreen } from '@/features/team/DuelScreen';
import { mockOpponentScore } from '@/mock/team';
import { t } from '@/text';

describe('Laget, duell', () => {
  it('väljer motståndare, spelar fem frågor och visar resultat', async () => {
    await renderRouter({ index: () => <DuelScreen /> });

    await fireEvent.press(await screen.findByRole('button', { name: /Jägare B/ }));

    expect(await screen.findByText(t.team.duel.progress(1, 5))).toBeTruthy();
    expect(screen.getByRole('header', { name: 'Låtsasfråga 1' })).toBeTruthy();

    // Utan val visas ett fel som läses upp.
    await fireEvent.press(screen.getByRole('button', { name: t.team.duel.next }));
    expect(await screen.findByRole('alert')).toBeTruthy();

    for (let i = 1; i <= 5; i++) {
      expect(await screen.findByText(t.team.duel.progress(i, 5))).toBeTruthy();
      // Alternativ A är rätt i låtsasfrågorna; svara rätt på alla utom den sista.
      await fireEvent.press(
        screen.getByRole('radio', { name: i < 5 ? 'Alternativ A' : 'Alternativ B' }),
      );
      expect(screen.getByRole('radio', { checked: true })).toBeTruthy();
      await fireEvent.press(
        screen.getByRole('button', { name: i < 5 ? t.team.duel.next : t.team.duel.finish }),
      );
    }

    expect(await screen.findByText(t.team.duel.you(4, 5))).toBeTruthy();
    expect(screen.getByText(t.team.duel.opponent('Jägare B', mockOpponentScore, 5))).toBeTruthy();
    expect(screen.getByText(t.team.duel.won)).toBeTruthy();
  });
});
