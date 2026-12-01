import type { StorageService } from '../storage/types';
import type { Identity, IdentityService } from './types';

export const IDENTITY_KEY = 'identity';

/** UUID v4. Använder crypto.randomUUID när den finns, annars Math.random. */
export function createId(): string {
  const c = (globalThis as { crypto?: { randomUUID?: () => string } }).crypto;
  if (c && typeof c.randomUUID === 'function') return c.randomUUID();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (ch) => {
    const r = Math.floor(Math.random() * 16);
    const v = ch === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export function createIdentityService(
  storage: StorageService,
  makeId: () => string = createId,
  now: () => Date = () => new Date(),
): IdentityService {
  let cached: Promise<Identity> | null = null;

  async function load(): Promise<Identity> {
    const saved = await storage.get<Identity>(IDENTITY_KEY);
    if (saved && typeof saved.anonymousId === 'string' && saved.anonymousId) return saved;
    const fresh: Identity = { anonymousId: makeId(), createdAt: now().toISOString() };
    await storage.set(IDENTITY_KEY, fresh);
    return fresh;
  }

  function getIdentity() {
    if (!cached) {
      cached = load().catch((e) => {
        cached = null;
        throw e;
      });
    }
    return cached;
  }

  return {
    getIdentity,
    async getAnonymousId() {
      return (await getIdentity()).anonymousId;
    },
    async linkAccount(accountId: string) {
      const current = await getIdentity();
      const linked: Identity = { ...current, accountId };
      await storage.set(IDENTITY_KEY, linked);
      cached = Promise.resolve(linked);
      return linked;
    },
    reset() {
      cached = null;
    },
  };
}
