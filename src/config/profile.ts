/**
 * Vilken version av appen som byggs. Sätts vid bygget med miljövariabeln EXPO_PUBLIC_PROFILE.
 *   full  – allt, med märkt låtsasinnehåll (standard)
 *   test1 – versionen till de tio testjägarna: bara granskat innehåll, idéskärmar, feedback
 */
export type Profile = 'full' | 'test1';

const PROFILES: readonly Profile[] = ['full', 'test1'];

export function parseProfile(value: string | undefined): Profile {
  return PROFILES.includes(value as Profile) ? (value as Profile) : 'full';
}

export const profile: Profile = parseProfile(process.env.EXPO_PUBLIC_PROFILE);
