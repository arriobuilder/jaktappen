import { storage } from '../storage';
import { createIdentityService } from './identity';

export { createId, createIdentityService, IDENTITY_KEY } from './identity';
export type { Identity, IdentityService } from './types';

export const identity = createIdentityService(storage);
