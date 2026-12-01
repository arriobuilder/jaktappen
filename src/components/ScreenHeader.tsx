import { router } from 'expo-router';
import { Pressable, View } from 'react-native';

import { t } from '@/text';
import { useTheme } from '@/theme';

import { AppText } from './AppText';

/** Rubrik för undersidor, med tillbaka-knapp. Rubriken är skärmens huvudrubrik. */
export function ScreenHeader({
  title,
  eyebrow,
  back = true,
}: {
  title: string;
  eyebrow?: string;
  back?: boolean;
}) {
  const theme = useTheme();
  return (
    <View style={{ gap: theme.space.sm }}>
      {back && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t.actions.back}
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
          hitSlop={theme.space.lg}
          style={{ alignSelf: 'flex-start', minHeight: theme.size.touch, justifyContent: 'center' }}
        >
          <AppText variant="label" tone="primary">
            {`← ${t.actions.back}`}
          </AppText>
        </Pressable>
      )}
      {eyebrow && (
        <AppText variant="eyebrow" tone="muted">
          {eyebrow}
        </AppText>
      )}
      <AppText variant="display" accessibilityRole="header">
        {title}
      </AppText>
    </View>
  );
}
