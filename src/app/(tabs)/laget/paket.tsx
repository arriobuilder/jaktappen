import { Redirect } from 'expo-router';

import { isEnabled } from '@/config/features';
import { PackagesScreen } from '@/features/team/PackagesScreen';

export default function Screen() {
  if (!isEnabled('team.leaderPackages')) return <Redirect href="/laget" />;
  return <PackagesScreen />;
}
