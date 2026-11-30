import type { Href } from 'expo-router';

import { AppText } from './AppText';
import { Row } from './Screen';
import { TextLink } from './TextLink';

/** Avsnittsrubrik med valfri länk till höger, som "Inför jakten · Alla paket" på Hem. */
export function SectionHeader({
  title,
  link,
}: {
  title: string;
  link?: { label: string; href: Href };
}) {
  return (
    <Row justify="space-between" align="baseline">
      <AppText variant="heading" accessibilityRole="header">
        {title}
      </AppText>
      {link && <TextLink href={link.href} label={link.label} />}
    </Row>
  );
}
