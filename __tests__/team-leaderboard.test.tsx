import { fireEvent, screen, within } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import { LeaderboardScreen } from '@/features/team/LeaderboardScreen';
import { t } from '@/text';

describe('Laget, topplista', () => {
  it('visar placering för skärmläsare och växlar mellan vecka och totalt', async () => {
    await renderRouter({ index: () => <LeaderboardScreen /> });

    // Vecka: Jägare B 140 först, du (Jägare A) 110 tvåa.
    expect(await screen.findByLabelText('Plats 1, Jägare B, 140 poäng')).toBeTruthy();
    expect(screen.getByLabelText('Plats 2, Jägare A, du, 110 poäng')).toBeTruthy();
    expect(screen.getByRole('tab', { name: t.team.leaderboard.week, selected: true })).toBeTruthy();

    await fireEvent.press(screen.getByRole('tab', { name: t.team.leaderboard.total }));

    expect(await screen.findByLabelText('Plats 1, Lagledare (låtsas), 610 poäng')).toBeTruthy();
    expect(screen.getByLabelText('Plats 3, Jägare A, du, 480 poäng')).toBeTruthy();
    expect(
      screen.getByRole('tab', { name: t.team.leaderboard.total, selected: true }),
    ).toBeTruthy();
    const me = screen.getByTestId('topplista-m-du');
    expect(within(me).getByText(t.team.you)).toBeTruthy();
  });
});
