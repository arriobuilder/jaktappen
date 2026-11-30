import { AppText } from '@/components';
import { t } from '@/text';

/** Visas medan tjänsten svarar. */
export function Loading() {
  return (
    <AppText tone="muted" accessibilityLiveRegion="polite">
      {t.team.loading}
    </AppText>
  );
}
