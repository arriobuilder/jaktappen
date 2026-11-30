import { View } from 'react-native';

import { AppText, Meter, Row } from '@/components';
import { hasStarted, readiness, readinessPercent, type PackageProgress } from '../readiness';
import { t } from '@/text';
import { useTheme } from '@/theme';

export function packageStatus(progress: PackageProgress): string {
  return hasStarted(progress) ? t.prepare.ready(readinessPercent(progress)) : t.prepare.notStarted;
}

/** Paketnamn, status i text och redo-mätare. Används på Hem och i Inför. */
export function PackageMeter({
  title,
  progress,
  meta,
}: {
  title: string;
  progress: PackageProgress;
  meta?: string;
}) {
  const theme = useTheme();
  const status = packageStatus(progress);
  return (
    <View style={{ gap: theme.space.md }}>
      <Row justify="space-between" align="baseline">
        <AppText variant="itemTitle" style={{ flexShrink: 1 }}>
          {title}
        </AppText>
        <AppText variant="meta" tone="muted">
          {status}
        </AppText>
      </Row>
      <Meter
        value={readiness(progress)}
        accessibilityLabel={t.prepare.readinessLabel(title, status)}
      />
      {meta ? (
        <AppText variant="meta" tone="muted">
          {meta}
        </AppText>
      ) : null}
    </View>
  );
}
