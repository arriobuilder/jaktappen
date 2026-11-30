import { fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import { PackagesScreen, isValidDate } from '@/features/team/PackagesScreen';
import { t } from '@/text';

describe('Laget, jaktledarens paket', () => {
  it('kräver paket och datum och visar sedan bekräftelse', async () => {
    await renderRouter({ index: () => <PackagesScreen /> });
    expect(await screen.findByText(t.team.packages.sentMeta('2026-11-14', 4))).toBeTruthy();

    await fireEvent.press(screen.getByRole('button', { name: t.team.packages.send }));
    expect(await screen.findByText(t.team.packages.errorPackage)).toBeTruthy();
    expect(screen.getByText(t.team.packages.errorDate)).toBeTruthy();

    await fireEvent.press(screen.getByRole('checkbox', { name: 'Exempelpaket 2' }));
    await fireEvent.changeText(screen.getByLabelText(t.team.packages.date), '2026-12-12');
    await fireEvent.press(screen.getByRole('button', { name: t.team.packages.send }));

    expect(await screen.findByText(t.team.packages.confirmTitle)).toBeTruthy();
    expect(
      screen.getByText(t.team.packages.confirmText('Exempelpaket 2', '2026-12-12')),
    ).toBeTruthy();
  });

  it('isValidDate', () => {
    expect(isValidDate('2026-12-12')).toBe(true);
    expect(isValidDate('2026-02-30')).toBe(false);
    expect(isValidDate('12/12/2026')).toBe(false);
  });
});
