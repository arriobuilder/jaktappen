import { useLocalSearchParams } from 'expo-router';

import { PackageScreen } from '@/features/prepare/PackageScreen';

export default function Package() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <PackageScreen id={String(id ?? '')} />;
}
