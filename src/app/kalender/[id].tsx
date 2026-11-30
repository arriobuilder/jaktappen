import { useLocalSearchParams } from 'expo-router';

import { EventDetailScreen } from '@/features/calendar/EventDetailScreen';

export default function CalendarEventRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <EventDetailScreen id={String(id ?? '')} />;
}
