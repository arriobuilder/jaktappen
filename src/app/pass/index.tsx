import { isEnabled } from '@/config/features';
import { IdeaScreen } from '@/features/ideas';
import { PassScreen } from '@/features/pass/PassScreen';

export default function PassRoute() {
  if (!isEnabled('area.pass')) return <IdeaScreen area="pass" />;
  return <PassScreen />;
}
