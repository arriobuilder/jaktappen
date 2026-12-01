import * as Clipboard from 'expo-clipboard';
import Constants from 'expo-constants';
import { useCallback, useEffect, useState } from 'react';
import { View } from 'react-native';

import {
  AppText,
  Badge,
  Button,
  Card,
  CardRows,
  Row,
  Screen,
  ScreenHeader,
  TextLink,
} from '@/components';
import { features, isEnabled, type FeatureKey } from '@/config/features';
import {
  analytics,
  identity as defaultIdentity,
  storage as defaultStorage,
  track,
  type IdentityService,
  type StorageService,
} from '@/services';
import { t } from '@/text';
import { useTheme } from '@/theme';

import { useAnalyticsBuffer } from './useAnalyticsBuffer';

export function appVersion(): string {
  return Constants.expoConfig?.version ?? '0.0.0';
}

export function SettingsScreen({
  identityService = defaultIdentity,
  storageService = defaultStorage,
}: {
  identityService?: IdentityService;
  storageService?: StorageService;
}) {
  const theme = useTheme();
  const tx = t.pass.settings;
  const [id, setId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [cleared, setCleared] = useState(false);

  const loadId = useCallback(() => {
    identityService
      .getAnonymousId()
      .then(setId)
      .catch(() => setId(null));
  }, [identityService]);

  useEffect(loadId, [loadId]);

  async function clearData() {
    await storageService.clear();
    identityService.reset();
    setConfirming(false);
    setCleared(true);
    setCopied(false);
    track('settings_local_data_cleared');
    loadId();
  }

  const flags = Object.keys(features) as FeatureKey[];

  return (
    <Screen>
      <ScreenHeader title={tx.title} eyebrow={tx.eyebrow} />

      <Card gap={theme.space.md}>
        <AppText variant="heading" accessibilityRole="header">
          {tx.identity.heading}
        </AppText>
        <AppText tone="muted">{tx.identity.help}</AppText>
        <AppText variant="bodyStrong" selectable>
          {id ?? tx.identity.loading}
        </AppText>
        {id && (
          <Button
            label={copied ? tx.identity.copied : tx.identity.copy}
            variant="secondary"
            style={{ alignSelf: 'flex-start' }}
            onPress={async () => {
              await Clipboard.setStringAsync(id);
              setCopied(true);
            }}
          />
        )}
      </Card>

      <Card gap={theme.space.xs}>
        <AppText variant="heading" accessibilityRole="header">
          {tx.version.heading}
        </AppText>
        <AppText>{tx.version.value(appVersion())}</AppText>
      </Card>

      <View style={{ gap: theme.space.md }}>
        <AppText variant="heading" accessibilityRole="header">
          {tx.features.heading}
        </AppText>
        <AppText tone="muted">{tx.features.help}</AppText>
        <Card padding="none">
          <CardRows>
            {flags.map((key) => {
              const on = isEnabled(key);
              return (
                <View key={key} accessible accessibilityLabel={tx.features.row(key, on)}>
                  <Row justify="space-between">
                    <AppText variant="meta">{key}</AppText>
                    <Badge
                      label={on ? tx.features.on : tx.features.off}
                      tone={on ? 'primary' : 'muted'}
                    />
                  </Row>
                </View>
              );
            })}
          </CardRows>
        </Card>
      </View>

      <Card gap={theme.space.md}>
        <AppText variant="heading" accessibilityRole="header">
          {tx.data.heading}
        </AppText>
        <AppText tone="muted">{tx.data.help}</AppText>
        {confirming ? (
          <View accessibilityRole="alert" style={{ gap: theme.space.md }}>
            <AppText variant="bodyStrong">{tx.data.confirmTitle}</AppText>
            <AppText>{tx.data.confirmText}</AppText>
            <Row gap={theme.space.md}>
              <Button label={tx.data.confirm} onPress={clearData} />
              <Button
                label={tx.data.cancel}
                variant="secondary"
                onPress={() => setConfirming(false)}
              />
            </Row>
          </View>
        ) : (
          <Button
            label={tx.data.clear}
            variant="secondary"
            style={{ alignSelf: 'flex-start' }}
            onPress={() => {
              setCleared(false);
              setConfirming(true);
            }}
          />
        )}
        <View accessibilityLiveRegion="polite" aria-live="polite">
          {cleared && <AppText variant="label">{tx.data.cleared}</AppText>}
        </View>
      </Card>

      <Card gap={theme.space.md}>
        <AppText variant="heading" accessibilityRole="header">
          {tx.about.heading}
        </AppText>
        <AppText>{tx.about.text}</AppText>
        <AppText variant="bodyStrong">{tx.about.licenses}</AppText>
        <AppText tone="muted">{tx.about.font}</AppText>
        <TextLink href="/installningar/tillganglighet" label={tx.about.accessibility} />
        <TextLink href="/integritet" label={t.test1.welcome.privacyLink} />
      </Card>

      {isEnabled('dev.menu') && <DevSection />}
    </Screen>
  );
}

function DevSection() {
  const theme = useTheme();
  const tx = t.pass.settings.dev;
  const buffer = useAnalyticsBuffer();
  const latest = [...buffer].reverse().slice(0, 50);

  return (
    <View style={{ gap: theme.space.md }}>
      <AppText variant="heading" accessibilityRole="header">
        {tx.heading}
      </AppText>
      <Row justify="space-between">
        <AppText variant="bodyStrong">{tx.analytics}</AppText>
        <AppText variant="meta" tone="muted">
          {tx.count(buffer.length)}
        </AppText>
      </Row>
      {latest.length === 0 ? (
        <AppText tone="muted">{tx.empty}</AppText>
      ) : (
        <Card padding="none">
          <CardRows>
            {latest.map((e, i) => (
              <View key={`${e.at}-${i}`} style={{ gap: theme.space.xxs }}>
                <AppText variant="label">{e.name}</AppText>
                <AppText variant="meta" tone="muted">
                  {`${e.at.slice(11, 19)} ${Object.keys(e.props).length ? JSON.stringify(e.props) : ''}`}
                </AppText>
              </View>
            ))}
          </CardRows>
        </Card>
      )}
      <Button
        label={tx.clear}
        variant="secondary"
        style={{ alignSelf: 'flex-start' }}
        onPress={() => analytics.clearBuffer()}
      />
    </View>
  );
}
