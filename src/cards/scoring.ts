import type { Card } from '@/content/types';
import { t } from '@/text';

function sameSet(a: string[], b: string[]): boolean {
  return a.length === b.length && a.every((x) => b.includes(x));
}

/** Rättar ett svar. Returnerar null när kortet saknar facit som går att rätta. */
export function score(card: Card, response: unknown): boolean | null {
  switch (card.kind) {
    case 'truefalse':
      return response === card.answer;
    case 'single':
    case 'image-choice':
    case 'sound':
      return response === card.answer;
    case 'multi':
      return Array.isArray(response) && sameSet(response as string[], card.answers);
    case 'order':
      return (
        Array.isArray(response) &&
        response.length === card.answer.length &&
        card.answer.every((id, i) => response[i] === id)
      );
    case 'sort': {
      const r = (response ?? {}) as Record<string, string>;
      return card.items.every((item) => r[item.id] === item.bucket);
    }
    case 'shoot-or-not':
      return response === card.answer;
    case 'tap-image': {
      const h = card.hotspot;
      const p = response as { x: number; y: number } | undefined;
      if (!h || !p) return null;
      return Math.hypot(p.x - h.x, p.y - h.y) <= h.radius;
    }
  }
}

/** Rätt svar i ord, för facit. Tom sträng när det inte finns något att visa. */
export function correctAnswerText(card: Card): string {
  const text = (opts: { id: string; text: string }[], id: string) =>
    opts.find((o) => o.id === id)?.text ?? '';
  switch (card.kind) {
    case 'truefalse':
      return card.answer ? t.train.trueLabel : t.train.falseLabel;
    case 'single':
    case 'image-choice':
    case 'sound':
      return text(card.options, card.answer);
    case 'multi':
      return card.answers.map((id) => text(card.options, id)).join(', ');
    case 'order':
      return card.answer.map((id, i) => `${i + 1}. ${text(card.items, id)}`).join('\n');
    case 'sort':
      return card.buckets
        .map(
          (b) =>
            `${b.label}: ${card.items
              .filter((i) => i.bucket === b.id)
              .map((i) => i.text)
              .join(', ')}`,
        )
        .join('\n');
    case 'shoot-or-not':
      return card.answer === 'shoot' ? t.train.shoot : t.train.hold;
    case 'tap-image':
      return '';
  }
}
