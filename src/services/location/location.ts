import * as Location from 'expo-location';

import type { LocationPermission, LocationService, Position, PositionResult } from './types';

function toPermission(res: { status: string; granted: boolean }): LocationPermission {
  if (res.granted) return 'granted';
  if (res.status === 'denied') return 'denied';
  return 'undetermined';
}

export function toPosition(obj: Location.LocationObject): Position {
  return {
    lat: obj.coords.latitude,
    lng: obj.coords.longitude,
    accuracy: obj.coords.accuracy ?? null,
    timestamp: obj.timestamp,
  };
}

function reasonOf(e: unknown): string {
  return e instanceof Error ? e.message : String(e);
}

/** Omslag kring expo-location. Fel blir tillstånd, inte undantag. Webben går via webbläsarens plats. */
export function createLocationService(): LocationService {
  async function getPermission(): Promise<LocationPermission> {
    try {
      return toPermission(await Location.getForegroundPermissionsAsync());
    } catch {
      return 'unavailable';
    }
  }

  async function requestPermission(): Promise<LocationPermission> {
    try {
      return toPermission(await Location.requestForegroundPermissionsAsync());
    } catch {
      return 'unavailable';
    }
  }

  return {
    getPermission,
    requestPermission,
    async getCurrentPosition(): Promise<PositionResult> {
      let permission = await getPermission();
      if (permission === 'undetermined') permission = await requestPermission();
      if (permission === 'denied') return { status: 'denied' };
      if (permission === 'unavailable') return { status: 'unavailable' };
      try {
        const obj = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
        return { status: 'ok', position: toPosition(obj) };
      } catch (e) {
        return { status: 'unavailable', reason: reasonOf(e) };
      }
    },
    async watchPosition(onPosition, onError) {
      try {
        const sub = await Location.watchPositionAsync(
          { accuracy: Location.Accuracy.Balanced, distanceInterval: 10 },
          (obj) => onPosition(toPosition(obj)),
          (reason) => onError?.(reason),
        );
        return () => sub.remove();
      } catch (e) {
        onError?.(reasonOf(e));
        return () => {};
      }
    },
  };
}
