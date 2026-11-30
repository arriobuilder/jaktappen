import type { IconName } from '@/components/icon';
import type { FeatureKey } from '@/config/features';
import { t } from '@/text';

export interface MenuItem {
  /** Namnet på mappen i src/app/(tabs). Varje flik är en egen stack. */
  name: string;
  href: string;
  label: string;
  icon?: IconName;
  /** Valfri brytare. Fliken göms om brytaren är av. */
  feature?: FeatureKey;
}

/**
 * Huvudmenyn. Byt ordning, ta bort eller lägg till flikar här.
 * En ny flik behöver också en mapp i src/app/(tabs) med _layout.tsx och index.tsx.
 */
export const menu: MenuItem[] = [
  { name: '(hem)', href: '/', label: t.menu.home, icon: 'home' },
  { name: 'trana', href: '/trana', label: t.menu.train, icon: 'train' },
  { name: 'infor', href: '/infor', label: t.menu.prepare, icon: 'prepare' },
  { name: 'sla-upp', href: '/sla-upp', label: t.menu.lookup, icon: 'lookup' },
  { name: 'laget', href: '/laget', label: t.menu.team, icon: 'team' },
];
