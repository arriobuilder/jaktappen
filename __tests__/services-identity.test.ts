import { createId, createIdentityService, IDENTITY_KEY } from '@/services/identity/identity';
import { createMemoryBackend, createStorage } from '@/services/storage/storage';

describe('Identitet', () => {
  it('skapar ett id vid första start och behåller det', async () => {
    const storage = createStorage(createMemoryBackend());
    const make = jest.fn(() => 'id-1');
    const a = createIdentityService(storage, make);
    expect(await a.getAnonymousId()).toBe('id-1');
    expect(await a.getAnonymousId()).toBe('id-1');
    expect(make).toHaveBeenCalledTimes(1);

    // Ny start av appen: samma lagring, ny tjänst.
    const b = createIdentityService(storage, () => 'id-2');
    expect(await b.getAnonymousId()).toBe('id-1');
    expect((await storage.get<{ anonymousId: string }>(IDENTITY_KEY))?.anonymousId).toBe('id-1');
  });

  it('samtidiga anrop ger samma id', async () => {
    const storage = createStorage(createMemoryBackend());
    let n = 0;
    const s = createIdentityService(storage, () => `id-${++n}`);
    const [x, y] = await Promise.all([s.getAnonymousId(), s.getAnonymousId()]);
    expect(x).toBe(y);
  });

  it('nytt id efter rensning', async () => {
    const storage = createStorage(createMemoryBackend());
    let n = 0;
    const s = createIdentityService(storage, () => `id-${++n}`);
    expect(await s.getAnonymousId()).toBe('id-1');
    await storage.clear();
    s.reset();
    expect(await s.getAnonymousId()).toBe('id-2');
  });

  it('konto kan kopplas utan att id:t byts', async () => {
    const storage = createStorage(createMemoryBackend());
    const s = createIdentityService(storage, () => 'anon');
    const linked = await s.linkAccount('konto-1');
    expect(linked).toMatchObject({ anonymousId: 'anon', accountId: 'konto-1' });
    expect(await createIdentityService(storage).getIdentity()).toMatchObject({
      accountId: 'konto-1',
    });
  });

  it('createId ger UUID v4, även utan crypto.randomUUID', () => {
    const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
    expect(createId()).toMatch(uuid);
    const original = Object.getOwnPropertyDescriptor(globalThis, 'crypto');
    Object.defineProperty(globalThis, 'crypto', { value: undefined, configurable: true });
    try {
      expect(createId()).toMatch(uuid);
    } finally {
      if (original) Object.defineProperty(globalThis, 'crypto', original);
    }
  });
});
