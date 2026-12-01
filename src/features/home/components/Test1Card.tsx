import type { Href } from 'expo-router';
import { View } from 'react-native';

import { AppText, Button, Card, FormMessage, Row } from '@/components';
import { INTRO_ROUND_HREF } from '@/features/test1/WelcomeScreen';
import { t } from '@/text';
import { useTheme } from '@/theme';

/**
 * Hem i Test1: att versionen är tidig, knapp till feedback (eller tack om svaren redan skickats)
 * och genvägar till tre kort och Träna.
 */
export function Test1Card({ feedbackSent }: { feedbackSent: boolean }) {
  const theme = useTheme();
  const text = t.test1.home;
  return (
    <Card gap={theme.space.md}>
      <AppText variant="heading" accessibilityRole="header">
        {text.testTitle}
      </AppText>
      {feedbackSent ? (
        <View style={{ gap: theme.space.xs }}>
          <FormMessage text={text.thanks} />
          <AppText tone="muted">{text.thanksText}</AppText>
        </View>
      ) : (
        <AppText>{text.testText}</AppText>
      )}
      <Button
        label={feedbackSent ? text.sendAgain : t.test1.feedbackButton}
        href="/feedback"
        variant={feedbackSent ? 'secondary' : 'primary'}
      />
      <Row gap={theme.space.md}>
        <Button
          label={text.startThree}
          href={INTRO_ROUND_HREF}
          variant="secondary"
          style={{ flex: 1 }}
        />
        <Button
          label={text.train}
          href={'/trana' as Href}
          variant="secondary"
          style={{ flex: 1 }}
        />
      </Row>
    </Card>
  );
}
