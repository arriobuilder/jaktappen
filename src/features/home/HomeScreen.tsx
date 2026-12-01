import type { Href } from 'expo-router';
import { View } from 'react-native';

import {
  AppText,
  Button,
  Card,
  CardRows,
  Dot,
  MascotSlot,
  MockBadge,
  MockNotice,
  Row,
  Screen,
  SectionHeader,
  TextLink,
  Tile,
} from '@/components';
import { isEnabled } from '@/config/features';
import { PackageMeter } from '@/features/prepare/components/PackageMeter';
import { useFeedbackSent } from '@/features/test1/store';
import { formatDayHeading, greetingFor } from '@/lib/date';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { IdeasSection } from './components/IdeasSection';
import { Test1Card } from './components/Test1Card';
import {
  getDailyQuestion,
  getDailySpecies,
  getHomePackages,
  getStreakWeeks,
  type DailySpecies,
} from './data';
import { useAsync } from '@/lib/async';

/** Rutter som byggs av andra delar. Typas löst tills de finns. */
const routes = {
  newThisYear: '/infor/nytt' as Href,
  yearRound: '/infor/aret-runt' as Href,
  pass: '/pass' as Href,
  calendar: '/kalender' as Href,
  settings: '/installningar' as Href,
};

export function HomeScreen({ now = new Date() }: { now?: Date }) {
  const theme = useTheme();
  const day = now.toDateString();
  const question = useAsync(() => getDailyQuestion(now), [day]);
  const species = useAsync(() => getDailySpecies(now), [day]);
  const packages = getHomePackages();
  const streak = getStreakWeeks();
  const feedback = isEnabled('test1.feedback');
  const feedbackSent = useFeedbackSent();
  // Låtsasinnehåll på Hem: dagens art, paketen, rutorna och veckor i rad.
  // Veckor i rad visas bara när annat låtsasinnehåll också syns, så att märkningen stämmer.
  const mockVisible =
    isEnabled('home.dailySpecies') || isEnabled('home.prepare') || isEnabled('home.tiles');

  return (
    <Screen>
      <Row justify="space-between" align="flex-end">
        <View>
          <AppText variant="eyebrow" tone="muted">
            {formatDayHeading(now)}
          </AppText>
          <AppText variant="display" accessibilityRole="header">
            {greetingFor(now)}
          </AppText>
        </View>
        {mockVisible && (
          <View style={{ paddingBottom: theme.space.xxs }}>
            <Row gap={theme.space.xs + 1}>
              <Dot />
              <AppText variant="label">{t.home.streak(streak)}</AppText>
            </Row>
          </View>
        )}
      </Row>

      <MascotSlot place="home" />

      {isEnabled('home.dailyQuestion') && (
        <Card variant="feature" padding="large" gap={theme.space.lg}>
          <Row justify="space-between">
            <AppText variant="eyebrow" tone="onPrimaryMuted">
              {t.home.dailyQuestion}
            </AppText>
            <AppText variant="eyebrow" tone="onPrimaryMuted">
              {question?.category ?? ''}
            </AppText>
          </Row>
          <AppText variant="feature" tone="onPrimary">
            {question?.text ?? t.home.loading}
          </AppText>
          <Button
            label={t.home.answer}
            href={(question ? `/trana/runda?kort=${question.id}` : '/trana') as Href}
            variant="inverse"
            style={{ alignSelf: 'flex-start' }}
          />
        </Card>
      )}

      {feedback && <Test1Card feedbackSent={feedbackSent === true} />}

      {isEnabled('home.dailySpecies') && species && <DailySpeciesCard species={species} />}

      {isEnabled('home.prepare') && (
        <View style={{ gap: theme.space.md }}>
          <SectionHeader
            title={t.home.prepare}
            link={{ label: t.home.allPackages, href: '/infor' }}
          />
          <Card padding="none">
            <CardRows>
              {packages.map((p) => (
                <PackageMeter key={p.id} title={p.title} progress={p.progress} />
              ))}
            </CardRows>
          </Card>
        </View>
      )}

      {isEnabled('home.tiles') && (
        <View style={{ gap: theme.space.md }}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: theme.space.md }}>
            <Tile
              title={t.home.tiles.newThisYear.title}
              text={t.home.tiles.newThisYear.text}
              href={routes.newThisYear}
              dot
            />
            <Tile
              title={t.home.tiles.yearRound.title}
              text={t.home.tiles.yearRound.text}
              href={routes.yearRound}
            />
            <Tile
              title={t.home.tiles.pass.title}
              text={t.home.tiles.pass.text}
              href={routes.pass}
            />
            <Tile
              title={t.home.tiles.calendar.title}
              text={t.home.tiles.calendar.text}
              href={routes.calendar}
            />
          </View>
        </View>
      )}

      {feedback && <IdeasSection />}

      <View style={{ alignSelf: 'flex-start' }}>
        <TextLink href={routes.settings} label={t.home.settings} />
      </View>

      {mockVisible && <MockNotice />}
    </Screen>
  );
}

function DailySpeciesCard({ species }: { species: DailySpecies }) {
  const theme = useTheme();
  return (
    <Card gap={theme.space.md}>
      <Row justify="space-between">
        <AppText variant="heading" accessibilityRole="header">
          {t.home.dailySpecies.title}
        </AppText>
        <MockBadge />
      </Row>
      <View
        accessible
        accessibilityRole="image"
        accessibilityLabel={t.home.dailySpecies.imageLabel(species.name)}
        style={{
          aspectRatio: 16 / 9,
          borderRadius: theme.radius.md,
          borderWidth: theme.line.thick,
          borderStyle: 'dashed',
          borderColor: theme.color.line,
          backgroundColor: theme.color.lineLight,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <AppText variant="meta" tone="muted">
          {t.home.dailySpecies.imageMissing}
        </AppText>
      </View>
      <AppText variant="itemTitle">{species.name}</AppText>
      <AppText tone="muted">{species.text ?? t.home.dailySpecies.textMissing}</AppText>
    </Card>
  );
}
