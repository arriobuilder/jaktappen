import { useTheme } from '@/theme';

import { iconGlyphs, type IconName } from './registry';

export interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
}

/** Visar ikonen om uppsättningen har den, annars ingenting. */
export function Icon({ name, size, color }: IconProps) {
  const theme = useTheme();
  const Glyph = iconGlyphs[name];
  if (!Glyph) return null;
  return <Glyph size={size ?? theme.size.icon} color={color ?? theme.color.text} />;
}

export function hasIcon(name: IconName): boolean {
  return Boolean(iconGlyphs[name]);
}
