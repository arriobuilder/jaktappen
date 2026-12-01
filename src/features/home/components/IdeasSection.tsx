import type { Href } from 'expo-router';
import { View } from 'react-native';

import { SectionHeader, Tile } from '@/components';
import { isEnabled, type FeatureKey } from '@/config/features';
import { t } from '@/text';
import { useTheme } from '@/theme';

type IdeaKey = keyof typeof t.test1.home.ideas;

const ideas: { key: IdeaKey; flag: FeatureKey; href: Href }[] = [
  { key: 'prepare', flag: 'area.prepare', href: '/infor' as Href },
  { key: 'lookup', flag: 'area.lookup', href: '/sla-upp' as Href },
  { key: 'team', flag: 'area.team', href: '/laget' as Href },
  { key: 'pass', flag: 'area.pass', href: '/pass' as Href },
];

/** Områden som är avstängda visas som idéer. Rutterna blir idéskärmar i Test1. */
export function ideasToShow(enabled: (key: FeatureKey) => boolean = isEnabled) {
  return ideas.filter((i) => !enabled(i.flag));
}

export function IdeasSection() {
  const theme = useTheme();
  const shown = ideasToShow();
  if (shown.length === 0) return null;
  return (
    <View style={{ gap: theme.space.md }}>
      <SectionHeader title={t.test1.home.ideasTitle} />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: theme.space.md }}>
        {shown.map((i) => (
          <Tile
            key={i.key}
            title={t.test1.home.ideas[i.key].title}
            text={t.test1.home.ideas[i.key].text}
            href={i.href}
          />
        ))}
      </View>
    </View>
  );
}
