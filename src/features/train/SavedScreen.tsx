import { useEffect, useState } from 'react';
import { Pressable } from 'react-native';

import {
  AppText,
  Card as Box,
  CardRows,
  EmptyState,
  ListItem,
  Screen,
  ScreenHeader,
} from '@/components';
import { content } from '@/content';
import type { Card } from '@/content/types';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { savedStore, useSaved } from './savedStore';

/** Lista med sparade frågor. */
export function SavedScreen() {
  const theme = useTheme();
  const saved = useSaved();
  const [cards, setCards] = useState<Card[]>([]);

  useEffect(() => {
    let alive = true;
    Promise.all(saved.map((id) => content.getCard(id))).then((c) => {
      if (alive) setCards(c.filter((x): x is Card => !!x));
    });
    return () => {
      alive = false;
    };
  }, [saved]);

  return (
    <Screen>
      <ScreenHeader title={t.train.savedHeading} />
      {cards.length === 0 ? (
        <EmptyState title={t.train.savedEmpty} text={t.train.savedEmptyText} />
      ) : (
        <Box padding="none">
          <CardRows>
            {cards.map((c) => (
              <ListItem
                key={c.id}
                title={c.prompt}
                subtitle={t.train.categories[c.category]}
                trailing={
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={t.train.savedRemove(c.prompt)}
                    onPress={() => savedStore.remove(c.id)}
                    style={{
                      minWidth: theme.size.touch,
                      minHeight: theme.size.touch,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <AppText variant="label" tone="primary">
                      ✕
                    </AppText>
                  </Pressable>
                }
              />
            ))}
          </CardRows>
        </Box>
      )}
    </Screen>
  );
}
