import { Redirect } from 'expo-router';

import { isEnabled } from '@/config/features';
import { LeaderboardScreen } from '@/features/team/LeaderboardScreen';

export default function Screen() {
  if (!isEnabled('team.leaderboard')) return <Redirect href="/laget" />;
  return <LeaderboardScreen />;
}
