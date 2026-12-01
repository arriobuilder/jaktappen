import { screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import { isEnabled, type FeatureKey } from '@/config/features';
import InforLayout from '@/app/(tabs)/infor/_layout';
import InforIndex from '@/app/(tabs)/infor/index';
import InforNytt from '@/app/(tabs)/infor/nytt';
import LagetLayout from '@/app/(tabs)/laget/_layout';
import LagetDuell from '@/app/(tabs)/laget/duell';
import LagetIndex from '@/app/(tabs)/laget/index';
import PassIndex from '@/app/pass/index';
import SlaUppKategori from '@/app/(tabs)/sla-upp/[kategori]';
import SlaUppLayout from '@/app/(tabs)/sla-upp/_layout';
import SlaUppIndex from '@/app/(tabs)/sla-upp/index';
import { t } from '@/text';

jest.mock('@/config/features', () => {
  const actual = jest.requireActual('@/config/features');
  return { ...actual, isEnabled: jest.fn(actual.isEnabled) };
});

const mocked = isEnabled as jest.MockedFunction<typeof isEnabled>;

/** Slår av de angivna brytarna, resten som i standardprofilen. */
function off(...keys: FeatureKey[]) {
  const actual = jest.requireActual<typeof import('@/config/features')>('@/config/features');
  mocked.mockImplementation((k) => (keys.includes(k) ? false : actual.isEnabled(k)));
}

const routes = {
  'infor/_layout': InforLayout,
  'infor/index': InforIndex,
  'infor/nytt': InforNytt,
  'laget/_layout': LagetLayout,
  'laget/index': LagetIndex,
  'laget/duell': LagetDuell,
  'sla-upp/_layout': SlaUppLayout,
  'sla-upp/index': SlaUppIndex,
  'sla-upp/[kategori]': SlaUppKategori,
  'pass/index': PassIndex,
};

describe('Områden bakom brytare', () => {
  afterEach(() => mocked.mockReset());

  it.each([
    ['/infor', 'area.prepare', 'prepare'],
    ['/sla-upp', 'area.lookup', 'lookup'],
    ['/laget', 'area.team', 'team'],
    ['/pass', 'area.pass', 'pass'],
  ] as const)('%s visar idéskärmen när %s är av', async (url, flag, area) => {
    off(flag);
    await renderRouter(routes, { initialUrl: url });
    expect(await screen.findByText(t.ideas.question)).toBeTruthy();
    expect(screen.getByText(t.ideas.areas[area].intro)).toBeTruthy();
  });

  it.each([
    ['/infor', t.prepare.title],
    ['/sla-upp', t.lookup.title],
    ['/laget', t.team.title],
    ['/pass', t.pass.title],
  ] as const)('%s visar det riktiga området när brytaren är på', async (url, title) => {
    off();
    await renderRouter(routes, { initialUrl: url });
    expect(await screen.findByRole('header', { name: title })).toBeTruthy();
    expect(screen.queryByText(t.ideas.question)).toBeNull();
  });

  it.each([
    ['/laget/duell', 'area.team', 'team', '/laget'],
    ['/infor/nytt', 'area.prepare', 'prepare', '/infor'],
    ['/sla-upp/arter', 'area.lookup', 'lookup', '/sla-upp'],
  ] as const)('%s leds till idéskärmen när %s är av', async (url, flag, area, index) => {
    off(flag);
    await renderRouter(routes, { initialUrl: url });
    expect(await screen.findByText(t.ideas.areas[area].intro)).toBeTruthy();
    expect(screen).toHavePathname(index);
  });

  it('undersidor visas som vanligt när brytaren är på', async () => {
    off();
    await renderRouter(routes, { initialUrl: '/laget/duell' });
    expect(screen).toHavePathname('/laget/duell');
    expect(screen.queryByText(t.ideas.question)).toBeNull();
  });
});
