import { useState } from 'react';
import { View } from 'react-native';

import { AppText, Badge, Card, MockNotice, Screen, ScreenHeader, Segmented } from '@/components';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { Loading } from './components/Loading';
import { teamService } from './service';
import type { LeaderboardEntry, LeaderboardPeriod } from './types';
import { useAsync } from '@/lib/async';

export function LeaderboardScreen() {
  const theme = useTheme();
  const [period, setPeriod] = useState<LeaderboardPeriod>('week');
  const entries = useAsync(() => teamService.getLeaderboard(period), [period]);

  return (
    <Screen>
      <ScreenHeader title={t.team.leaderboard.title} />
      <MockNotice />
      <Segmented<LeaderboardPeriod>
        accessibilityLabel={t.team.leaderboard.periodLabel}
        value={period}
        onChange={setPeriod}
        options={[
          { value: 'week', label: t.team.leaderboard.week },
          { value: 'total', label: t.team.leaderboard.total },
        ]}
      />
      {!entries ? (
        <Loading />
      ) : (
        <Card padding="none">
          <View role="list">
            {entries.map((e, i) => (
              <LeaderboardRow key={e.memberId} entry={e} first={i === 0} />
            ))}
          </View>
        </Card>
      )}
      <View style={{ height: theme.space.sm }} />
    </Screen>
  );
}

function LeaderboardRow({ entry, first }: { entry: LeaderboardEntry; first: boolean }) {
  const theme = useTheme();
  const label = t.team.leaderboard.rowLabel(entry.rank, entry.name, entry.points, entry.isMe);
  return (
    <View
      role="listitem"
      accessible
      accessibilityLabel={label}
      testID={`topplista-${entry.memberId}`}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: theme.space.md,
        minHeight: theme.size.touch,
        paddingVertical: theme.space.md,
        paddingHorizontal: theme.space.xl,
        borderTopWidth: first ? 0 : theme.line.thin,
        borderTopColor: theme.color.lineLight,
        backgroundColor: entry.isMe ? theme.color.lineLight : theme.color.surface,
        borderLeftWidth: entry.isMe ? theme.line.accent + 1 : 0,
        borderLeftColor: theme.color.primary,
      }}
    >
      <AppText
        variant="itemTitle"
        tone={entry.isMe ? 'primary' : 'muted'}
        style={{ minWidth: theme.space.xxl }}
      >
        {t.team.leaderboard.rank(entry.rank)}
      </AppText>
      <AppText variant="itemTitle" style={{ flex: 1 }}>
        {entry.name}
      </AppText>
      {entry.isMe ? <Badge label={t.team.you} tone="primary" /> : null}
      <AppText variant="bodyStrong">{t.team.leaderboard.points(entry.points)}</AppText>
    </View>
  );
}
