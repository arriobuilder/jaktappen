import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { RoundScreen, requestFromParams, savedStore } from '@/features/train';

export default function Screen() {
  const params = useLocalSearchParams();
  // Sparade frågor läses en gång när rundan öppnas.
  const [savedIds] = useState(() => savedStore.getAll());
  return <RoundScreen request={requestFromParams(params, savedIds)} />;
}
