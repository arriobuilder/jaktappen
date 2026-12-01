import { Pressable, View, type GestureResponderEvent, type LayoutChangeEvent } from 'react-native';
import { useState } from 'react';

import { AppText, Button } from '@/components';
import type { TapImageCard } from '@/content/types';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { score } from '../scoring';
import type { CardRendererProps } from '../types';
import { MediaFrame } from './parts';

/**
 * Tryck på bilden. Utan träffzon rättas kortet inte: platshållaren visas och användaren går vidare.
 * Träffzonen sätts av instruktör och gissas aldrig.
 */
export function TapImageRenderer({ card, answered, onAnswer }: CardRendererProps<TapImageCard>) {
  const theme = useTheme();
  const [size, setSize] = useState({ w: 1, h: 1 });
  const onLayout = (e: LayoutChangeEvent) =>
    setSize({ w: e.nativeEvent.layout.width || 1, h: e.nativeEvent.layout.height || 1 });

  if (!card.hotspot) {
    return (
      <View style={{ gap: theme.space.lg }}>
        <MediaFrame media={card.media} kind="image" />
        <AppText variant="bodyStrong" tone="signal">
          {t.train.hotspotMissing}
        </AppText>
        {!answered && (
          <Button
            label={t.train.continue}
            variant="secondary"
            onPress={() =>
              onAnswer({ cardId: card.id, kind: card.kind, response: null, correct: null })
            }
          />
        )}
      </View>
    );
  }

  const tap = (e: GestureResponderEvent) => {
    if (answered) return;
    const p = { x: e.nativeEvent.locationX / size.w, y: e.nativeEvent.locationY / size.h };
    onAnswer({ cardId: card.id, kind: card.kind, response: p, correct: score(card, p) });
  };
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={card.prompt}
      onLayout={onLayout}
      onPress={tap}
    >
      <MediaFrame media={card.media} kind="image" />
    </Pressable>
  );
}
