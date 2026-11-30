import { render, screen } from '@testing-library/react-native';

import StartScreen from '@/app/index';
import { t } from '@/text';

describe('Startskärmen', () => {
  it('visar appens namn', async () => {
    await render(<StartScreen />);
    expect(await screen.findByText(t.appName)).toBeTruthy();
  });
});
