import type { ComponentType } from 'react';

export interface IconGlyphProps {
  size: number;
  color: string;
}

/**
 * Ikonuppsättningen. Tom från början: appen visar då inga ikoner.
 * Välj en uppsättning senare genom att fylla den här listan, utan att röra skärmarna.
 */
export const iconGlyphs: Partial<Record<IconName, ComponentType<IconGlyphProps>>> = {};

export type IconName = 'home' | 'train' | 'prepare' | 'lookup' | 'team' | 'close' | 'bookmark';
