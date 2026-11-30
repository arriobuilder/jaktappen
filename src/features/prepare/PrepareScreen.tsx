import { Link, type Href } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import {
  AppText,
  Button,
  Card,
  CardRows,
  Chip,
  ChipRow,
  ListItem,
  MockNotice,
  Screen,
  ScreenHeader,
  SectionHeader,
} from '@/components';
import { isEnabled } from '@/config/features';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { PackageMeter } from './components/PackageMeter';
import { filterPackages, getPackages, packageFilters, type PackageFilter } from './data';

export const prepareRoutes = {
  package: (id: string) => ({ pathname: '/infor/[id]', params: { id } }) as Href,
  newThisYear: '/infor/nytt' as Href,
  yearRound: '/infor/aret-runt' as Href,
  shootingLog: '/infor/uppskjutning' as Href,
  train: (id: string) => `/trana/runda?paket=${encodeURIComponent(id)}` as Href,
};

export function PrepareScreen() {
  const theme = useTheme();
  const [selected, setSelected] = useState<PackageFilter[]>([]);
  const packages = filterPackages(getPackages(), selected);
  const toggle = (f: PackageFilter) =>
    setSelected((s) => (s.includes(f) ? s.filter((x) => x !== f) : [...s, f]));

  return (
    <Screen>
      <ScreenHeader title={t.prepare.title} back={false} />
      <AppText tone="muted">{t.prepare.intro}</AppText>

      {isEnabled('prepare.packages') && (
        <View style={{ gap: theme.space.md }}>
          <SectionHeader title={t.prepare.packages} />
          <View accessibilityRole="toolbar" accessibilityLabel={t.prepare.filters.label}>
            <ChipRow>
              {packageFilters.map((f) => (
                <Chip
                  key={f}
                  label={t.prepare.filters[f]}
                  selected={selected.includes(f)}
                  onPress={() => toggle(f)}
                />
              ))}
            </ChipRow>
          </View>
          {packages.length === 0 ? (
            <View style={{ gap: theme.space.md, alignItems: 'flex-start' }}>
              <AppText tone="muted">{t.prepare.noPackages}</AppText>
              <Button
                label={t.prepare.clearFilters}
                variant="secondary"
                onPress={() => setSelected([])}
              />
            </View>
          ) : (
            <Card padding="none">
              <CardRows>
                {packages.map((p) => (
                  <Link key={p.id} href={prepareRoutes.package(p.id)} asChild>
                    <Pressable accessibilityRole="link" style={{ minHeight: theme.size.touch }}>
                      <PackageMeter
                        title={p.title}
                        progress={p.progress}
                        meta={t.prepare.questions(p.progress.total)}
                      />
                    </Pressable>
                  </Link>
                ))}
              </CardRows>
            </Card>
          )}
        </View>
      )}

      <View style={{ gap: theme.space.md }}>
        <SectionHeader title={t.prepare.more} />
        <Card padding="none">
          <CardRows>
            {[
              isEnabled('prepare.newThisYear') && (
                <ListItem
                  key="nytt"
                  title={t.prepare.links.newThisYear}
                  subtitle={t.prepare.links.newThisYearText}
                  href={prepareRoutes.newThisYear}
                />
              ),
              isEnabled('prepare.yearRound') && (
                <ListItem
                  key="aret"
                  title={t.prepare.links.yearRound}
                  subtitle={t.prepare.links.yearRoundText}
                  href={prepareRoutes.yearRound}
                />
              ),
              isEnabled('prepare.shootingLog') && (
                <ListItem
                  key="logg"
                  title={t.prepare.links.shootingLog}
                  subtitle={t.prepare.links.shootingLogText}
                  href={prepareRoutes.shootingLog}
                />
              ),
            ].filter(Boolean)}
          </CardRows>
        </Card>
      </View>

      <MockNotice />
    </Screen>
  );
}
