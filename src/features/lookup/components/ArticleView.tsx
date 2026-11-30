import { Linking, Pressable, View } from 'react-native';

import { AppText, Card, CardRows, MockBadge, Row } from '@/components';
import { t } from '@/text';
import { useTheme } from '@/theme';

import type {
  Article,
  ArticleBlock,
  CalloutBlock,
  FactBoxBlock,
  ImageBlock,
  ListBlock,
  Source,
} from '../types';
import { formatReviewDate } from '../format';

/**
 * Rubrik med nivå. `header` för iPhone och Android, `aria-level` så att webben får rätt h-nivå.
 * Skärmens huvudrubrik (nivå 1) sätts av ScreenHeader.
 */
export function headingProps(level: 2 | 3 | 4) {
  return { accessibilityRole: 'header' as const, 'aria-level': level };
}

/**
 * Visar ett uppslag: ingress och alla sorters block. Används i Slå upp och kan
 * återanvändas av andra delar (t.ex. nyheter) som har innehåll i samma form.
 * Rubrik, källor och granskning ligger utanför, se `ArticleMeta`.
 */
export function ArticleView({
  article,
  showLead = true,
}: {
  article: Pick<Article, 'lead' | 'blocks' | 'mock'>;
  showLead?: boolean;
}) {
  const theme = useTheme();
  return (
    <View style={{ gap: theme.space.lg }}>
      {article.mock ? <MockBadge /> : null}
      {showLead && article.lead ? <AppText variant="bodyStrong">{article.lead}</AppText> : null}
      {article.blocks.map((block, i) => (
        <BlockView key={i} block={block} />
      ))}
    </View>
  );
}

export function BlockView({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case 'heading':
      return (
        <AppText variant="heading" {...headingProps(2)}>
          {block.text}
        </AppText>
      );
    case 'paragraph':
      return <AppText>{block.text}</AppText>;
    case 'list':
      return <ListView block={block} />;
    case 'image':
      return <ImageView block={block} />;
    case 'factBox':
      return <FactBoxView block={block} />;
    case 'callout':
      return <CalloutView block={block} />;
    case 'sourceList':
      return <SourceList title={block.title ?? t.lookup.article.sources} sources={block.sources} />;
  }
}

function ListView({ block }: { block: ListBlock }) {
  const theme = useTheme();
  return (
    <View role="list" style={{ gap: theme.space.xs }}>
      {block.items.map((item, i) => (
        <View key={i} role="listitem" style={{ flexDirection: 'row', gap: theme.space.sm }}>
          <AppText aria-hidden importantForAccessibility="no">
            {block.ordered ? `${i + 1}.` : '•'}
          </AppText>
          <AppText style={{ flex: 1 }}>{item}</AppText>
        </View>
      ))}
    </View>
  );
}

function ImageView({ block }: { block: ImageBlock }) {
  const theme = useTheme();
  return (
    <View style={{ gap: theme.space.xs }}>
      <View
        accessible
        accessibilityRole="image"
        accessibilityLabel={block.alt}
        style={{
          aspectRatio: 3 / 2,
          borderRadius: theme.radius.md,
          borderWidth: theme.line.thick,
          borderStyle: 'dashed',
          borderColor: theme.color.line,
          backgroundColor: theme.color.lineLight,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <AppText variant="meta" tone="muted" aria-hidden importantForAccessibility="no">
          {t.lookup.article.imagePlaceholder}
        </AppText>
      </View>
      <AppText variant="meta">{block.caption}</AppText>
      <AppText variant="meta" tone="muted">
        {t.lookup.article.imageCredit(block.author, block.license)}
      </AppText>
      {block.sourceUrl ? (
        <SourceLink source={{ title: block.sourceUrl, url: block.sourceUrl }} />
      ) : null}
    </View>
  );
}

function FactBoxView({ block }: { block: FactBoxBlock }) {
  const theme = useTheme();
  return (
    <Card padding="none">
      <View style={{ paddingTop: theme.space.lg, paddingHorizontal: theme.space.xl }}>
        <AppText variant="eyebrow" tone="muted" {...headingProps(3)}>
          {block.title ?? t.lookup.article.factBox}
        </AppText>
      </View>
      <CardRows>
        {block.rows.map((row) => (
          <Row key={row.label} justify="space-between" align="baseline" gap={theme.space.md}>
            <AppText variant="label">{row.label}</AppText>
            <AppText>{row.value}</AppText>
          </Row>
        ))}
      </CardRows>
    </Card>
  );
}

function CalloutView({ block }: { block: CalloutBlock }) {
  const theme = useTheme();
  const accent = block.tone === 'warning' ? theme.color.signal : theme.color.primary;
  return (
    <View
      accessibilityRole={block.tone === 'warning' ? 'alert' : 'summary'}
      style={{
        backgroundColor: theme.color.surface,
        borderLeftWidth: theme.line.accent + 2,
        borderLeftColor: accent,
        borderRadius: theme.radius.sm,
        padding: theme.space.lg,
        gap: theme.space.xs,
      }}
    >
      <AppText variant="bodyStrong" tone={block.tone === 'warning' ? 'signal' : 'primary'}>
        {block.title ?? t.lookup.article.callout[block.tone]}
      </AppText>
      <AppText>{block.text}</AppText>
    </View>
  );
}

function SourceLink({ source }: { source: Source }) {
  const theme = useTheme();
  if (!source.url) return <AppText>{source.title}</AppText>;
  const url = source.url;
  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={t.lookup.article.openSource(source.title)}
      onPress={() => void Linking.openURL(url)}
      style={{ minHeight: theme.size.touch, justifyContent: 'center', alignSelf: 'flex-start' }}
    >
      <AppText variant="label" tone="primary">
        {source.title}
      </AppText>
    </Pressable>
  );
}

/** Lista med källor. Källor med adress blir länkar. */
export function SourceList({ title, sources }: { title: string; sources: Source[] }) {
  const theme = useTheme();
  return (
    <View style={{ gap: theme.space.xs }}>
      <AppText variant="heading" {...headingProps(2)}>
        {title}
      </AppText>
      {sources.length === 0 ? (
        <AppText tone="muted">{t.lookup.article.noSources}</AppText>
      ) : (
        <View role="list" style={{ gap: theme.space.xxs }}>
          {sources.map((s, i) => (
            <View key={`${s.title}-${i}`} role="listitem">
              <SourceLink source={s} />
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

/** Källor och granskningsdatum under ett uppslag. */
export function ArticleMeta({
  article,
}: {
  article: Pick<Article, 'sources' | 'reviewedAt' | 'expiresAt'>;
}) {
  const theme = useTheme();
  return (
    <View style={{ gap: theme.space.md }}>
      <SourceList title={t.lookup.article.sources} sources={article.sources} />
      <View style={{ gap: theme.space.xxs }}>
        <AppText variant="meta" tone="muted">
          {article.reviewedAt
            ? t.lookup.article.reviewed(formatReviewDate(article.reviewedAt))
            : t.lookup.article.notReviewed}
        </AppText>
        {article.expiresAt ? (
          <AppText variant="meta" tone="muted">
            {t.lookup.article.expires(formatReviewDate(article.expiresAt))}
          </AppText>
        ) : null}
      </View>
    </View>
  );
}
