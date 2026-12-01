import { isEnabled } from '@/config/features';
import { IdeaScreen } from '@/features/ideas';
import { LookupScreen } from '@/features/lookup/LookupScreen';

export default function Screen() {
  if (!isEnabled('area.lookup')) return <IdeaScreen area="lookup" />;
  return <LookupScreen />;
}
