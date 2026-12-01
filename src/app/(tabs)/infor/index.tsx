import { isEnabled } from '@/config/features';
import { PrepareScreen } from '@/features/prepare/PrepareScreen';
import { IdeaScreen } from '@/features/ideas';

export default function Index() {
  if (!isEnabled('area.prepare')) return <IdeaScreen area="prepare" />;
  return <PrepareScreen />;
}
