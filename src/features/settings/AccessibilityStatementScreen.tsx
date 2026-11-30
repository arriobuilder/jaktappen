import { AppText, Screen, ScreenHeader } from '@/components';
import { t } from '@/text';

/** Platshållare tills redogörelsen är skriven. */
export function AccessibilityStatementScreen() {
  return (
    <Screen>
      <ScreenHeader title={t.pass.settings.about.accessibility} />
      <AppText tone="muted">{t.pass.settings.about.accessibilityPlaceholder}</AppText>
    </Screen>
  );
}
