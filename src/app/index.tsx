import { StyleSheet, Text, View } from 'react-native';

import { t } from '@/text';
import { theme } from '@/theme';

export default function StartScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>{t.appName}</Text>
      <Text style={styles.subtitle}>{t.start.subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.space.screen,
    backgroundColor: theme.color.background,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: theme.color.text,
  },
  subtitle: {
    marginTop: 8,
    fontSize: 15,
    color: theme.color.textMuted,
    textAlign: 'center',
  },
});
