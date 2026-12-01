import { Redirect, useLocalSearchParams } from 'expo-router';

import { isEnabled } from '@/config/features';
import { NewsItemScreen } from '@/features/news/NewsItemScreen';

export default function Screen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  if (!isEnabled('team.news')) return <Redirect href="/laget" />;
  return <NewsItemScreen id={String(id)} />;
}
