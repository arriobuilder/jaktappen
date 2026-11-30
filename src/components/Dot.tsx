import { View } from 'react-native';

import { useTheme } from '@/theme';

/**
 * Liten signalprick, t.ex. vid veckor i rad och nyheter.
 * Dekoration: betydelsen står alltid i text bredvid, så den döljs för skärmläsare.
 */
export function Dot() {
  const theme = useTheme();
  const d = theme.size.dot;
  return (
    <View
      aria-hidden
      importantForAccessibility="no-hide-descendants"
      style={{ width: d, height: d, borderRadius: d / 2, backgroundColor: theme.color.signal }}
    />
  );
}
