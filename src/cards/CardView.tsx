import type { ComponentType } from 'react';

import type { Card } from '@/content/types';

import { registry } from './registry';
import type { CardRendererProps } from './types';

/** Visar rätt renderare för kortets sort. */
export function CardView(props: CardRendererProps<Card>) {
  const Renderer = registry[props.card.kind].Renderer as ComponentType<CardRendererProps<Card>>;
  return <Renderer {...props} />;
}
