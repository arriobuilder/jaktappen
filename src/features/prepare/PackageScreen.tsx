import { View } from 'react-native';

import {
  AppText,
  Button,
  Card,
  CardRows,
  Checkbox,
  EmptyState,
  MockBadge,
  MockNotice,
  Row,
  Screen,
  ScreenHeader,
  SectionHeader,
  TextLink,
} from '@/components';
import { isEnabled } from '@/config/features';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { checklistStore, useChecklist } from './checklistStore';
import { PackageMeter } from './components/PackageMeter';
import { getPackage, type PrepPackage } from './data';
import { prepareRoutes } from './PrepareScreen';
import { useShootingLog } from './shootingLog';

export function PackageScreen({ id }: { id: string }) {
  const pkg = getPackage(id);
  if (!pkg) {
    return (
      <Screen>
        <ScreenHeader title={t.prepare.detail.notFound} />
        <EmptyState title={t.prepare.detail.notFound} text={t.prepare.detail.notFoundText} />
      </Screen>
    );
  }
  return <PackageDetail pkg={pkg} />;
}

function PackageDetail({ pkg }: { pkg: PrepPackage }) {
  const theme = useTheme();
  const d = t.prepare.detail;

  return (
    <Screen>
      <ScreenHeader title={pkg.title} eyebrow={d.eyebrow} />
      <MockNotice />

      <Card gap={theme.space.lg}>
        <Row justify="space-between">
          <AppText variant="eyebrow" tone="muted">
            {t.prepare.readiness}
          </AppText>
          <MockBadge />
        </Row>
        <PackageMeter
          title={pkg.title}
          progress={pkg.progress}
          meta={t.prepare.questions(pkg.progress.total)}
        />
        <Button label={d.train} href={prepareRoutes.train(pkg.id)} size="lg" />
      </Card>

      {isEnabled('prepare.checklists') && <Checklist pkg={pkg} />}
      {isEnabled('prepare.shootingLog') && <ShootingLogSummary />}
    </Screen>
  );
}

function Checklist({ pkg }: { pkg: PrepPackage }) {
  const theme = useTheme();
  const checked = useChecklist(pkg.id);
  const done = pkg.checklist.filter((i) => checked[i.id]).length;
  return (
    <View style={{ gap: theme.space.md }}>
      <SectionHeader title={t.prepare.detail.checklist} />
      <AppText variant="meta" tone="muted" accessibilityLiveRegion="polite">
        {t.prepare.detail.checklistDone(done, pkg.checklist.length)}
      </AppText>
      <Card padding="none">
        <CardRows>
          {pkg.checklist.map((item) => (
            <Checkbox
              key={item.id}
              label={item.label}
              checked={!!checked[item.id]}
              onChange={(v) => checklistStore.setChecked(pkg.id, item.id, v)}
            />
          ))}
        </CardRows>
      </Card>
    </View>
  );
}

function ShootingLogSummary() {
  const theme = useTheme();
  const entries = useShootingLog();
  return (
    <View style={{ gap: theme.space.md }}>
      <SectionHeader title={t.prepare.detail.shootingLog} />
      <Card gap={theme.space.md}>
        <AppText>{t.prepare.detail.shootingLogText(entries.length)}</AppText>
        <View style={{ alignSelf: 'flex-start' }}>
          <TextLink href={prepareRoutes.shootingLog} label={t.prepare.detail.openLog} />
        </View>
      </Card>
    </View>
  );
}
