import * as Clipboard from 'expo-clipboard';
import { useState } from 'react';
import { Share, View } from 'react-native';

import { AppText, Button, Card, FormMessage, MockNotice, Screen, ScreenHeader } from '@/components';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { Loading } from './components/Loading';

import { teamService } from './service';
import { useAsync } from '@/lib/async';

export function InviteScreen() {
  const theme = useTheme();
  const link = useAsync(() => teamService.getInviteLink(), []);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    if (!link) return;
    await Clipboard.setStringAsync(link);
    setCopied(true);
  };

  const share = async () => {
    if (!link) return;
    try {
      await Share.share({ message: t.team.invite.shareMessage(link), url: link });
    } catch {
      // Användaren avbröt eller delning saknas (t.ex. vissa webbläsare). Kopiera fungerar ändå.
    }
  };

  return (
    <Screen>
      <ScreenHeader title={t.team.invite.title} />
      <MockNotice />
      <AppText tone="muted">{t.team.invite.intro}</AppText>
      <Card gap={theme.space.md}>
        <AppText variant="eyebrow" tone="muted">
          {t.team.invite.linkLabel}
        </AppText>
        {!link ? (
          <Loading />
        ) : (
          <AppText
            variant="bodyStrong"
            selectable
            accessibilityLabel={`${t.team.invite.linkLabel}: ${link}`}
          >
            {link}
          </AppText>
        )}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: theme.space.sm }}>
          <Button label={t.team.invite.copy} onPress={copy} />
          <Button label={t.team.invite.share} variant="secondary" onPress={share} />
        </View>
        {copied ? <FormMessage text={t.team.invite.copied} /> : null}
      </Card>
    </Screen>
  );
}
