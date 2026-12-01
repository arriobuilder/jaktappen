import { isEnabled } from '@/config/features';
import { IdeaScreen } from '@/features/ideas';
import { TeamScreen } from '@/features/team/TeamScreen';

export default function Screen() {
  if (!isEnabled('area.team')) return <IdeaScreen area="team" />;
  return <TeamScreen />;
}
