import { useEffect, useState } from 'react';
import { View } from 'react-native';

import {
  AppText,
  Button,
  Card as Box,
  CardRows,
  Chip,
  ChipRow,
  EmptyState,
  ListItem,
  Screen,
  SectionHeader,
} from '@/components';
import { isEnabled } from '@/config/features';
import { content } from '@/content';
import type { Card, CategoryId } from '@/content/types';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { useSaved } from './savedStore';

/** Träna: starta en runda, välj kategori, alla format, sparade frågor. */
export function TrainHome() {
  const theme = useTheme();
  const [categories, setCategories] = useState<CategoryId[]>([]);
  const [picked, setPicked] = useState<CategoryId[]>([]);
  const [savedCards, setSavedCards] = useState<Card[]>([]);
  const saved = useSaved();

  useEffect(() => {
    content.getCategories().then(setCategories);
  }, []);

  useEffect(() => {
    let alive = true;
    Promise.all(saved.map((id) => content.getCard(id))).then((cards) => {
      if (alive) setSavedCards(cards.filter((c): c is Card => !!c));
    });
    return () => {
      alive = false;
    };
  }, [saved]);

  const toggle = (c: CategoryId) =>
    setPicked((p) => (p.includes(c) ? p.filter((x) => x !== c) : [...p, c]));

  const mixedHref = {
    pathname: '/trana/runda' as const,
    params: picked.length ? { kategori: picked.join(',') } : {},
  };

  return (
    <Screen>
      <View style={{ gap: theme.space.sm }}>
        <AppText variant="display" accessibilityRole="header">
          {t.train.title}
        </AppText>
        <AppText tone="muted">{t.train.intro}</AppText>
      </View>

      {isEnabled('train.categories') && categories.length > 0 && (
        <View style={{ gap: theme.space.md }}>
          <SectionHeader title={t.train.categoriesHeading} />
          <ChipRow>
            {categories.map((c) => (
              <Chip
                key={c}
                label={t.train.categories[c]}
                selected={picked.includes(c)}
                onPress={() => toggle(c)}
              />
            ))}
          </ChipRow>
        </View>
      )}

      <View style={{ gap: theme.space.md }}>
        <Button label={t.train.startMixed} href={mixedHref} size="lg" />
        <Button
          label={t.train.allFormats}
          href={{ pathname: '/trana/runda', params: { typ: 'alla-format' } }}
          variant="secondary"
          accessibilityLabel={`${t.train.allFormats}. ${t.train.allFormatsHint}`}
        />
        <AppText variant="meta" tone="muted">
          {t.train.allFormatsHint}
        </AppText>
      </View>

      {isEnabled('train.saved') && (
        <View style={{ gap: theme.space.md }}>
          <SectionHeader
            title={t.train.savedHeading}
            link={
              savedCards.length ? { label: t.actions.showAll, href: '/trana/sparade' } : undefined
            }
          />
          {savedCards.length === 0 ? (
            <EmptyState title={t.train.savedEmpty} text={t.train.savedEmptyText} />
          ) : (
            <>
              <Box padding="none">
                <CardRows>
                  {savedCards.map((c) => (
                    <ListItem
                      key={c.id}
                      title={c.prompt}
                      subtitle={t.train.categories[c.category]}
                    />
                  ))}
                </CardRows>
              </Box>
              <Button
                label={t.train.savedOpen}
                href={{ pathname: '/trana/runda', params: { typ: 'sparade' } }}
                variant="secondary"
              />
            </>
          )}
        </View>
      )}
    </Screen>
  );
}
