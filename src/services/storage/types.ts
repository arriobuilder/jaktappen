/**
 * Lokal nyckel-värde-lagring för JSON. Appen fungerar utan nät och utan konto,
 * så allt sparas lokalt först. En senare synk mot server kan läggas bakom samma gränssnitt.
 */
export interface StorageService {
  get<T>(key: string): Promise<T | null>;
  set<T>(key: string, value: T): Promise<void>;
  remove(key: string): Promise<void>;
  /** Tar bort allt som appen sparat under sitt prefix, inget annat. */
  clear(): Promise<void>;
  /** Alla nycklar under prefixet, utan prefix. */
  keys(): Promise<string[]>;
}

/** Den del av AsyncStorage som tjänsten behöver. Gör det lätt att byta eller testa. */
export interface KeyValueBackend {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
  getAllKeys(): Promise<readonly string[]>;
  multiRemove(keys: readonly string[]): Promise<void>;
}
