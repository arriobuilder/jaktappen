import { Redirect, Stack, usePathname } from 'expo-router';

import { isEnabled } from '@/config/features';
import type { IdeaArea } from '@/services';

import { getIdea } from './ideas';

/**
 * Stacken för ett område. När områdets brytare är av visas idéskärmen på startsidan,
 * och länkar direkt till undersidor leds dit, så att inget låtsasinnehåll syns.
 */
export function AreaStack({ area }: { area: IdeaArea }) {
  const { flag, index } = getIdea(area);
  const pathname = usePathname();
  if (!isEnabled(flag) && pathname.startsWith(`${index}/`)) return <Redirect href={index} />;
  return <Stack screenOptions={{ headerShown: false }} />;
}
