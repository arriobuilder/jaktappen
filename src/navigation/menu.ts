import type { IconName } from '@/components/icon';
import { t } from '@/text';

export interface MenuItem {
  /** Namnet på rutten i src/app/(tabs). */
  name: string;
  href: string;
  label: string;
  icon?: IconName;
}

/**
 * Huvudmenyn. Byt ordning, ta bort eller lägg till flikar här.
 * En ny flik behöver också en fil i src/app/(tabs).
 */
export const menu: MenuItem[] = [
  { name: 'index', href: '/', label: t.menu.home, icon: 'home' },
  { name: 'trana', href: '/trana', label: t.menu.train, icon: 'train' },
  { name: 'infor', href: '/infor', label: t.menu.prepare, icon: 'prepare' },
  { name: 'sla-upp', href: '/sla-upp', label: t.menu.lookup, icon: 'lookup' },
  { name: 'laget', href: '/laget', label: t.menu.team, icon: 'team' },
];
