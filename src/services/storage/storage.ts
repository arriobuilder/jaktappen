import type { KeyValueBackend, StorageService } from './types';

export const STORAGE_PREFIX = 'jaktappen:';

/** Skapar en lagring med namnrymd. Värden sparas som JSON. Trasig JSON läses som saknad. */
export function createStorage(
  backend: KeyValueBackend,
  prefix: string = STORAGE_PREFIX,
): StorageService {
  const full = (key: string) => `${prefix}${key}`;
  return {
    async get<T>(key: string) {
      const raw = await backend.getItem(full(key));
      if (raw == null) return null;
      try {
        return JSON.parse(raw) as T;
      } catch {
        return null;
      }
    },
    async set<T>(key: string, value: T) {
      await backend.setItem(full(key), JSON.stringify(value));
    },
    async remove(key: string) {
      await backend.removeItem(full(key));
    },
    async keys() {
      const all = await backend.getAllKeys();
      return all.filter((k) => k.startsWith(prefix)).map((k) => k.slice(prefix.length));
    },
    async clear() {
      const all = await backend.getAllKeys();
      const ours = all.filter((k) => k.startsWith(prefix));
      if (ours.length > 0) await backend.multiRemove(ours);
    },
  };
}

/** Lagring i minnet. För tester och som reserv om AsyncStorage saknas. */
export function createMemoryBackend(): KeyValueBackend {
  const map = new Map<string, string>();
  return {
    getItem: async (k) => map.get(k) ?? null,
    setItem: async (k, v) => {
      map.set(k, v);
    },
    removeItem: async (k) => {
      map.delete(k);
    },
    getAllKeys: async () => [...map.keys()],
    multiRemove: async (keys) => {
      for (const k of keys) map.delete(k);
    },
  };
}
