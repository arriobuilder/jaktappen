import { Card, CardRows, ListItem } from '@/components';
import { t } from '@/text';

import { lookupRoutes } from '../routes';
import type { ArticleSummary } from '../types';

/** Uppslag i ett kort, en rad per uppslag som länkar till artikeln. */
export function EntryList({
  entries,
  showCategory = false,
}: {
  entries: ArticleSummary[];
  /** Visa kategorin till höger, t.ex. i sökträffar där kategorierna blandas. */
  showCategory?: boolean;
}) {
  return (
    <Card padding="none">
      <CardRows>
        {entries.map((e) => (
          <ListItem
            key={e.id}
            title={e.title}
            subtitle={e.lead}
            meta={showCategory ? t.lookup.categories.names[e.category] : undefined}
            href={lookupRoutes.article(e.id)}
          />
        ))}
      </CardRows>
    </Card>
  );
}
