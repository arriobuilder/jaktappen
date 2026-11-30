import { fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';
import * as Clipboard from 'expo-clipboard';
import { Share } from 'react-native';

import { InviteScreen } from '@/features/team/InviteScreen';
import { mockInviteLink } from '@/mock/team';
import { t } from '@/text';

jest.mock('expo-clipboard', () => ({ setStringAsync: jest.fn(() => Promise.resolve(true)) }));

describe('Laget, bjud in', () => {
  it('kopierar länken', async () => {
    await renderRouter({ index: () => <InviteScreen /> });
    expect(await screen.findByText(mockInviteLink)).toBeTruthy();

    await fireEvent.press(screen.getByRole('button', { name: t.team.invite.copy }));

    expect(Clipboard.setStringAsync).toHaveBeenCalledWith(mockInviteLink);
    expect(await screen.findByText(t.team.invite.copied)).toBeTruthy();
  });

  it('delar länken', async () => {
    const share = jest
      .spyOn(Share, 'share')
      .mockResolvedValue({ action: 'sharedAction', activityType: undefined });
    await renderRouter({ index: () => <InviteScreen /> });
    await screen.findByText(mockInviteLink);

    await fireEvent.press(screen.getByRole('button', { name: t.team.invite.share }));

    expect(share).toHaveBeenCalledWith(expect.objectContaining({ url: mockInviteLink }));
  });
});
