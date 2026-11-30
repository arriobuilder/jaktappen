import { Redirect } from 'expo-router';

import { isEnabled } from '@/config/features';
import { NewsListScreen } from '@/features/news/NewsListScreen';

export default function Screen() {
  if (!isEnabled('team.news')) return <Redirect href="/laget" />;
  return <NewsListScreen />;
}
