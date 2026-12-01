import { View } from 'react-native';

import { AppText, Screen, ScreenHeader } from '@/components';
import { t } from '@/text';
import { useTheme } from '@/theme';

/** Integritet i Test1: vad som sparas, var, varför och hur länge. */
export function PrivacyScreen() {
  const theme = useTheme();
  const text = t.test1.privacy;
  return (
    <Screen>
      <ScreenHeader title={text.title} eyebrow={text.eyebrow} />
      <AppText>{text.intro}</AppText>
      {text.sections.map((section) => (
        <View key={section.heading} style={{ gap: theme.space.sm }}>
          <AppText variant="heading" accessibilityRole="header">
            {section.heading}
          </AppText>
          <View style={{ gap: theme.space.xs }}>
            {section.items.map((item) => (
              <AppText key={item}>{section.items.length > 1 ? `• ${item}` : item}</AppText>
            ))}
          </View>
        </View>
      ))}
    </Screen>
  );
}
