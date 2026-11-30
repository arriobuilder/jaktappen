import type { ComponentType } from 'react';

/** Platser där en maskot kan stå. */
export type MascotPlace = 'home' | 'answer';

/**
 * Maskoten per plats. Tomt betyder att platsen inte syns.
 * Fyll i en komponent här när en maskot är vald.
 */
export const mascot: Partial<Record<MascotPlace, ComponentType>> = {};
