import { createLocationService } from './location';

export { createLocationService, toPosition } from './location';
export type { LocationPermission, LocationService, Position, PositionResult } from './types';

export const location = createLocationService();
