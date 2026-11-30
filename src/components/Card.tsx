import { Children, Fragment, type ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '@/theme';

export type CardVariant = 'surface' | 'feature';

export interface CardProps {
  variant?: CardVariant;
  /** Inre luft. `none` för kort som består av rader (se CardRow). */
  padding?: 'normal' | 'large' | 'none';
  gap?: number;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
}

export function Card({ variant = 'surface', padding = 'normal', gap, style, children }: CardProps) {
  const theme = useTheme();
  const surface: ViewStyle =
    variant === 'feature'
      ? { backgroundColor: theme.color.primary }
      : {
          backgroundColor: theme.color.surface,
          borderColor: theme.color.line,
          borderWidth: theme.line.thin,
        };
  const pad: ViewStyle =
    padding === 'none'
      ? {}
      : padding === 'large'
        ? { padding: theme.space.xxl }
        : { paddingVertical: theme.space.lg, paddingHorizontal: theme.space.xl };

  return (
    <View style={[{ borderRadius: theme.radius.lg, overflow: 'hidden', gap }, surface, pad, style]}>
      {children}
    </View>
  );
}

/** Rader i ett kort, med tunn linje mellan. */
export function CardRows({ children }: { children: ReactNode }) {
  const theme = useTheme();
  const items = Children.toArray(children);
  return (
    <>
      {items.map((child, i) => (
        <Fragment key={i}>
          {i > 0 && (
            <View style={{ height: theme.line.thin, backgroundColor: theme.color.lineLight }} />
          )}
          <View
            style={{
              paddingVertical: theme.space.lg,
              paddingHorizontal: theme.space.xl,
              gap: theme.space.md,
            }}
          >
            {child}
          </View>
        </Fragment>
      ))}
    </>
  );
}
