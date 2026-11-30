import { AppText } from './AppText';
import { Screen } from './Screen';
import { t } from '@/text';

/** Tom flik tills den byggs. */
export function ComingSoon({ title }: { title: string }) {
  return (
    <Screen>
      <AppText variant="display" accessibilityRole="header">
        {title}
      </AppText>
      <AppText tone="muted">{t.placeholder.comingSoon}</AppText>
    </Screen>
  );
}
