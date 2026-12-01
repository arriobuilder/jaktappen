import { Pressable, StyleSheet, View } from 'react-native';

import { AppText, Dot } from '@/components';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { dayKey, formatDayLong, monthGrid } from './dates';

/** Månadsvy. Varje dag är en knapp med fullt namn: "måndag 1 december, 2 händelser". */
export function MonthGrid({
  year,
  month,
  counts,
  selectedKey,
  todayKey,
  onSelect,
}: {
  year: number;
  month: number;
  counts: Record<string, number>;
  selectedKey: string;
  todayKey: string;
  onSelect: (key: string) => void;
}) {
  const theme = useTheme();
  const rows = monthGrid(year, month);

  return (
    <View style={{ gap: theme.space.xxs }}>
      {/* Veckodagarna står redan i varje dags namn, så raden döljs för skärmläsare. */}
      <View
        aria-hidden
        importantForAccessibility="no-hide-descendants"
        style={{ flexDirection: 'row' }}
      >
        {t.pass.calendar.weekdaysShort.map((w) => (
          <View key={w} style={styles.cell}>
            <AppText variant="eyebrow" tone="muted">
              {w}
            </AppText>
          </View>
        ))}
      </View>
      {rows.map((row, i) => (
        <View key={i} style={{ flexDirection: 'row', gap: theme.space.xxs }}>
          {row.map((date, j) => {
            if (!date) return <View key={j} style={styles.cell} />;
            const key = dayKey(date);
            const count = counts[key] ?? 0;
            const selected = key === selectedKey;
            const today = key === todayKey;
            return (
              <Pressable
                key={key}
                accessibilityRole="button"
                accessibilityLabel={t.pass.calendar.dayLabel(
                  formatDayLong(date),
                  count,
                  today,
                  selected,
                )}
                accessibilityState={{ selected }}
                onPress={() => onSelect(key)}
                style={StyleSheet.flatten([
                  styles.cell,
                  {
                    minHeight: theme.size.touch,
                    borderRadius: theme.radius.sm,
                    gap: theme.space.xxs,
                    borderWidth: today ? theme.line.thick : 0,
                    borderColor: theme.color.primary,
                    backgroundColor: selected ? theme.color.primary : 'transparent',
                  },
                ])}
              >
                <AppText variant="label" tone={selected ? 'onPrimary' : 'default'}>
                  {String(date.getDate())}
                </AppText>
                {count > 0 ? <Dot /> : <View style={{ height: theme.size.dot }} />}
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  cell: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
