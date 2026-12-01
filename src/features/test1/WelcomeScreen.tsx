import { router, type Href } from 'expo-router';
import { Pressable, View } from 'react-native';

import { AppText, Button, Screen, TextLink } from '@/components';
import { track } from '@/services';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { markIntroSeen } from './store';

/** Rundan med tre kort som visas efter välkomstsidan. */
export const INTRO_ROUND_HREF = '/trana/runda?typ=intro' as Href;

/** Första minuten i Test1: vad appen är, att den är tidig, att svaren är anonyma. */
export function WelcomeScreen() {
  const theme = useTheme();
  const text = t.test1.welcome;

  const finish = async (choice: 'cards' | 'skip') => {
    await markIntroSeen();
    track('intro_completed', { choice });
    router.replace(choice === 'cards' ? INTRO_ROUND_HREF : '/');
  };

  return (
    <Screen>
      <View style={{ gap: theme.space.sm }}>
        <AppText variant="eyebrow" tone="muted">
          {text.eyebrow}
        </AppText>
        <AppText variant="display" accessibilityRole="header">
          {text.title}
        </AppText>
      </View>

      <View style={{ gap: theme.space.lg }}>
        <AppText variant="bodyStrong">{text.what}</AppText>
        <AppText>{text.early}</AppText>
        <View style={{ gap: theme.space.xs }}>
          <AppText>{text.anonymous}</AppText>
          <View style={{ alignSelf: 'flex-start' }}>
            <TextLink href="/integritet" label={text.privacyLink} />
          </View>
        </View>
      </View>

      <View style={{ gap: theme.space.md }}>
        <Button label={text.start} size="lg" onPress={() => finish('cards')} />
        <Pressable
          accessibilityRole="button"
          onPress={() => finish('skip')}
          hitSlop={theme.space.sm}
          style={{
            alignSelf: 'center',
            minHeight: theme.size.touch,
            justifyContent: 'center',
            paddingHorizontal: theme.space.lg,
          }}
        >
          <AppText variant="label" tone="primary">
            {text.skip}
          </AppText>
        </Pressable>
      </View>
    </Screen>
  );
}
