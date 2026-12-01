import AsyncStorage from '@react-native-async-storage/async-storage';

import { createStorage } from './storage';
import type { KeyValueBackend } from './types';

export { createMemoryBackend, createStorage, STORAGE_PREFIX } from './storage';
export type { KeyValueBackend, StorageService } from './types';

/** Appens lagring. AsyncStorage använder localStorage på webben. */
export const storage = createStorage(AsyncStorage as unknown as KeyValueBackend);
