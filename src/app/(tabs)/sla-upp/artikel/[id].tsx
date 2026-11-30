import { useLocalSearchParams } from 'expo-router';

import { ArticleScreen } from '@/features/lookup/ArticleScreen';

export default function Screen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <ArticleScreen id={String(id ?? '')} />;
}
