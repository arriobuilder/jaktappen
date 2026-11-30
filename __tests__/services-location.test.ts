import * as Location from 'expo-location';

import { createLocationService } from '@/services/location/location';

jest.mock('expo-location', () => ({
  Accuracy: { Balanced: 3 },
  getForegroundPermissionsAsync: jest.fn(),
  requestForegroundPermissionsAsync: jest.fn(),
  getCurrentPositionAsync: jest.fn(),
  watchPositionAsync: jest.fn(),
}));

const m = Location as jest.Mocked<typeof Location>;
const perm = (status: string, granted: boolean) =>
  ({ status, granted, canAskAgain: true, expires: 'never' }) as never;
const fix = {
  coords: {
    latitude: 59.1,
    longitude: 17.2,
    accuracy: 12,
    altitude: null,
    altitudeAccuracy: null,
    heading: null,
    speed: null,
  },
  timestamp: 1000,
} as Location.LocationObject;

describe('Plats', () => {
  beforeEach(() => jest.resetAllMocks());

  it('ger position när lov finns', async () => {
    m.getForegroundPermissionsAsync.mockResolvedValue(perm('granted', true));
    m.getCurrentPositionAsync.mockResolvedValue(fix);
    const res = await createLocationService().getCurrentPosition();
    expect(res).toEqual({
      status: 'ok',
      position: { lat: 59.1, lng: 17.2, accuracy: 12, timestamp: 1000 },
    });
    expect(m.requestForegroundPermissionsAsync).not.toHaveBeenCalled();
  });

  it('frågar om lov första gången', async () => {
    m.getForegroundPermissionsAsync.mockResolvedValue(perm('undetermined', false));
    m.requestForegroundPermissionsAsync.mockResolvedValue(perm('granted', true));
    m.getCurrentPositionAsync.mockResolvedValue(fix);
    expect((await createLocationService().getCurrentPosition()).status).toBe('ok');
    expect(m.requestForegroundPermissionsAsync).toHaveBeenCalledTimes(1);
  });

  it('nekat lov ger denied', async () => {
    m.getForegroundPermissionsAsync.mockResolvedValue(perm('undetermined', false));
    m.requestForegroundPermissionsAsync.mockResolvedValue(perm('denied', false));
    expect(await createLocationService().getCurrentPosition()).toEqual({ status: 'denied' });
    expect(m.getCurrentPositionAsync).not.toHaveBeenCalled();
  });

  it('fel blir unavailable, inte undantag', async () => {
    m.getForegroundPermissionsAsync.mockRejectedValue(new Error('ingen modul'));
    expect(await createLocationService().getPermission()).toBe('unavailable');
    m.getForegroundPermissionsAsync.mockResolvedValue(perm('granted', true));
    m.getCurrentPositionAsync.mockRejectedValue(new Error('timeout'));
    expect(await createLocationService().getCurrentPosition()).toEqual({
      status: 'unavailable',
      reason: 'timeout',
    });
  });

  it('följer positionen och slutar följa', async () => {
    const remove = jest.fn();
    m.watchPositionAsync.mockImplementation(async (_o, cb) => {
      cb(fix);
      return { remove };
    });
    const seen: number[] = [];
    const stop = await createLocationService().watchPosition((p) => seen.push(p.lat));
    expect(seen).toEqual([59.1]);
    stop();
    expect(remove).toHaveBeenCalled();
  });
});
