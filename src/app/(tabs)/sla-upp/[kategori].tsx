import { useLocalSearchParams } from 'expo-router';

import { CategoryScreen } from '@/features/lookup/CategoryScreen';

export default function Screen() {
  const { kategori } = useLocalSearchParams<{ kategori: string }>();
  return <CategoryScreen categoryId={String(kategori ?? '')} />;
}
