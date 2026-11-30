import AsyncStorage from '@react-native-async-storage/async-storage';

import { createMemoryBackend, createStorage, storage, STORAGE_PREFIX } from '@/services/storage';

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

describe('Lagring', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it('sparar och läser JSON under prefixet', async () => {
    await storage.set('a', { n: 1, list: ['x'] });
    expect(await storage.get('a')).toEqual({ n: 1, list: ['x'] });
    expect(await AsyncStorage.getItem(`${STORAGE_PREFIX}a`)).toBe('{"n":1,"list":["x"]}');
  });

  it('saknad nyckel och trasig JSON ger null', async () => {
    expect(await storage.get('saknas')).toBeNull();
    await AsyncStorage.setItem(`${STORAGE_PREFIX}trasig`, '{inte json');
    expect(await storage.get('trasig')).toBeNull();
  });

  it('tar bort en nyckel', async () => {
    await storage.set('a', 1);
    await storage.remove('a');
    expect(await storage.get('a')).toBeNull();
  });

  it('rensar bara appens egna nycklar', async () => {
    await storage.set('a', 1);
    await storage.set('b', 2);
    await AsyncStorage.setItem('annan:nyckel', 'kvar');
    expect((await storage.keys()).sort()).toEqual(['a', 'b']);
    await storage.clear();
    expect(await storage.keys()).toEqual([]);
    expect(await AsyncStorage.getItem('annan:nyckel')).toBe('kvar');
  });

  it('minneslagring fungerar med samma gränssnitt', async () => {
    const s = createStorage(createMemoryBackend(), 'test:');
    await s.set('x', true);
    expect(await s.get('x')).toBe(true);
    await s.clear();
    expect(await s.get('x')).toBeNull();
  });
});
