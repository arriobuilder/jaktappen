import { Redirect } from 'expo-router';

import { isEnabled } from '@/config/features';
import { DuelScreen } from '@/features/team/DuelScreen';

export default function Screen() {
  if (!isEnabled('team.duel')) return <Redirect href="/laget" />;
  return <DuelScreen />;
}
