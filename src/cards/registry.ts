import type { ComponentType } from 'react';

import type { FeatureKey } from '@/config/features';
import { isEnabled } from '@/config/features';
import type { CardKind, CardOfKind } from '@/content/types';
import { t } from '@/text';

import { ImageChoiceRenderer } from './kinds/ImageChoice';
import { MultiRenderer } from './kinds/Multi';
import { OrderRenderer } from './kinds/Order';
import { ShootOrNotRenderer } from './kinds/ShootOrNot';
import { SingleRenderer } from './kinds/Single';
import { SortRenderer } from './kinds/Sort';
import { SoundRenderer } from './kinds/Sound';
import { TapImageRenderer } from './kinds/TapImage';
import { TrueFalseRenderer } from './kinds/TrueFalse';
import type { CardRendererProps } from './types';

export interface CardKindEntry<K extends CardKind> {
  label: string;
  Renderer: ComponentType<CardRendererProps<CardOfKind<K>>>;
  /** Brytare som kan gömma sorten. */
  flag?: FeatureKey;
}

/** Kortsorter. En ny sort är en ny fil i `kinds/` och en rad här. */
export const registry: { [K in CardKind]: CardKindEntry<K> } = {
  truefalse: { label: t.train.kinds.truefalse, Renderer: TrueFalseRenderer },
  single: { label: t.train.kinds.single, Renderer: SingleRenderer },
  multi: { label: t.train.kinds.multi, Renderer: MultiRenderer },
  order: { label: t.train.kinds.order, Renderer: OrderRenderer },
  sort: { label: t.train.kinds.sort, Renderer: SortRenderer },
  'image-choice': {
    label: t.train.kinds['image-choice'],
    Renderer: ImageChoiceRenderer,
    flag: 'train.formats.image',
  },
  'tap-image': {
    label: t.train.kinds['tap-image'],
    Renderer: TapImageRenderer,
    flag: 'train.formats.tapImage',
  },
  'shoot-or-not': {
    label: t.train.kinds['shoot-or-not'],
    Renderer: ShootOrNotRenderer,
    flag: 'train.formats.shootOrNot',
  },
  sound: { label: t.train.kinds.sound, Renderer: SoundRenderer, flag: 'train.formats.sound' },
};

export function kindLabel(kind: CardKind): string {
  return registry[kind].label;
}

export function isKindEnabled(kind: CardKind): boolean {
  const flag = registry[kind].flag;
  return flag ? isEnabled(flag) : true;
}

export function enabledKinds(): CardKind[] {
  return (Object.keys(registry) as CardKind[]).filter(isKindEnabled);
}

export function getRenderer<K extends CardKind>(kind: K): CardKindEntry<K>['Renderer'] {
  return registry[kind].Renderer;
}
