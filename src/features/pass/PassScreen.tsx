import { useState } from 'react';

import { AppText, Button, Screen, ScreenHeader } from '@/components';
import { isEnabled } from '@/config/features';
import { mockPass } from '@/mock/pass';
import { location as defaultLocation, track, type LocationService } from '@/services';
import { t } from '@/text';

import { announce } from './announce';
import { accuracyText, formatCoord, PositionCard, type PositionState } from './PositionCard';
import { SunCard } from './SunCard';
import { TimerCard } from './TimerCard';

export function PassScreen({
  now = new Date(),
  locationService = defaultLocation,
  clock,
}: {
  now?: Date;
  locationService?: LocationService;
  clock?: () => number;
}) {
  const [pos, setPos] = useState<PositionState>({ status: 'idle' });
  const locationOn = isEnabled('pass.location');

  if (!isEnabled('pass.screen')) {
    return (
      <Screen>
        <ScreenHeader title={t.pass.title} />
        <AppText tone="muted">{t.pass.disabled}</AppText>
      </Screen>
    );
  }

  async function requestPosition() {
    setPos({ status: 'loading' });
    track('pass_position_requested');
    const res = await locationService.getCurrentPosition();
    track('pass_position_result', { status: res.status });
    if (res.status === 'ok') {
      setPos({ status: 'ok', position: res.position });
      announce(
        t.pass.position.summary(
          formatCoord(res.position.lat),
          formatCoord(res.position.lng),
          accuracyText(res.position),
        ),
      );
    } else {
      setPos({ status: res.status });
      announce(
        res.status === 'denied' ? t.pass.position.deniedTitle : t.pass.position.unavailableTitle,
      );
    }
  }

  const own = pos.status === 'ok' ? pos.position : null;

  return (
    <Screen>
      <ScreenHeader title={t.pass.title} eyebrow={t.pass.eyebrow} />
      <AppText tone="muted">{t.pass.intro}</AppText>
      {locationOn ? (
        <PositionCard state={pos} onRequest={requestPosition} />
      ) : (
        <AppText tone="muted">{t.pass.position.disabled}</AppText>
      )}
      <SunCard
        date={now}
        coords={own ?? mockPass.defaultPlace}
        placeholderName={own ? undefined : mockPass.defaultPlace.name}
      />
      <TimerCard clock={clock} />
      <Button label={t.pass.play} href="/trana" variant="secondary" />
    </Screen>
  );
}
