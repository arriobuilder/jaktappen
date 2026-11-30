import { useState } from 'react';

import { AppText, Button, Card, TextField } from '@/components';
import { t } from '@/text';
import { useTheme } from '@/theme';

/** Anmälan till nyhetsbrev. Bara gränssnitt: knappen är avstängd tills det finns en tjänst. */
export function NewsletterSignup() {
  const theme = useTheme();
  const [email, setEmail] = useState('');
  const s = t.team.news.newsletter;
  return (
    <Card gap={theme.space.md}>
      <AppText variant="heading" accessibilityRole="header">
        {s.heading}
      </AppText>
      <AppText tone="muted">{s.text}</AppText>
      <TextField
        label={s.label}
        value={email}
        onChangeText={setEmail}
        placeholder={s.placeholder}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        hint={s.notConnected}
      />
      <Button label={s.submit} disabled accessibilityHint={s.notConnected} />
    </Card>
  );
}
