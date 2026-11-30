import { fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import { TeamScreen, validateJoinCode } from '@/features/team/TeamScreen';
import { mockTeam } from '@/mock/team';
import { t } from '@/text';

describe('Laget', () => {
  it('visar laget, medlemmarna och länkar till delarna', async () => {
    await renderRouter({ index: () => <TeamScreen /> });

    expect(screen.getByRole('header', { name: t.team.title })).toBeTruthy();
    expect(await screen.findByText(mockTeam.name)).toBeTruthy();
    for (const m of mockTeam.members) expect(screen.getByText(m.name)).toBeTruthy();
    for (const key of ['duel', 'leaderboard', 'packages', 'news', 'invite'] as const) {
      expect(screen.getByRole('link', { name: new RegExp(t.team.links[key].title) })).toBeTruthy();
    }
  });

  it('kontrollerar lagkoden och läser upp felet', async () => {
    await renderRouter({ index: () => <TeamScreen /> });
    const join = screen.getByRole('button', { name: t.team.join.join });

    await fireEvent.press(join);
    expect(await screen.findByRole('alert', { name: t.team.join.errorEmpty })).toBeTruthy();

    await fireEvent.changeText(screen.getByLabelText(t.team.join.label), 'ab-1');
    await fireEvent.press(join);
    expect(await screen.findByRole('alert', { name: t.team.join.errorFormat })).toBeTruthy();

    await fireEvent.changeText(screen.getByLabelText(t.team.join.label), 'abc123');
    await fireEvent.press(join);
    expect(await screen.findByText(t.team.join.joined('ABC123'))).toBeTruthy();
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('validateJoinCode', () => {
    expect(validateJoinCode('')).toBe(t.team.join.errorEmpty);
    expect(validateJoinCode('ABC12')).toBe(t.team.join.errorFormat);
    expect(validateJoinCode(' Abc123 ')).toBeNull();
  });
});
