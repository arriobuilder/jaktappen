import { fireEvent, render, screen } from '@testing-library/react-native';
import { useState } from 'react';

import { CardView, type CardResult } from '@/cards';
import { shuffleAvoiding } from '@/cards/shuffle';
import { allCardsFromFiles } from '@/content/service';
import type { Card, CardKind, CardOfKind } from '@/content/types';
import { t } from '@/text';

const cards = allCardsFromFiles();
function cardById<K extends CardKind>(id: string, kind: K): CardOfKind<K> {
  const c = cards.find((x) => x.id === id);
  if (!c || c.kind !== kind) throw new Error(`saknar ${id}`);
  return c as CardOfKind<K>;
}

function Harness({ card, onResult }: { card: Card; onResult: (r: CardResult) => void }) {
  const [answered, setAnswered] = useState<CardResult | null>(null);
  return (
    <CardView
      card={card}
      answered={answered}
      onAnswer={(r) => {
        setAnswered(r);
        onResult(r);
      }}
    />
  );
}

async function play(card: Card) {
  const results: CardResult[] = [];
  await render(<Harness card={card} onResult={(r) => results.push(r)} />);
  return results;
}

async function press(name: string) {
  for (const role of ['button', 'radio', 'checkbox'] as const) {
    const found = screen.queryAllByRole(role, { name });
    if (found.length) {
      await fireEvent.press(found[0]);
      return;
    }
  }
  throw new Error(`hittar ingen knapp: ${name}`);
}

describe('Renderare', () => {
  it('sant/falskt: knapparna rättar', async () => {
    const card = cardById('MRK-RADJUR', 'truefalse');
    const r = await play(card);
    await press(t.train.falseLabel);
    expect(r[0].correct).toBe(true);
    const r2 = await play(card);
    await press(t.train.trueLabel);
    expect(r2[0].correct).toBe(false);
  });

  it('sant/falskt: svepytan har knappar som alternativ', async () => {
    const card = cardById('T-SUGGA-SANT', 'truefalse');
    const r = await play(card);
    expect(screen.getByTestId('truefalse-swipe')).toBeTruthy();
    // Svepet har knappar som alternativ (WCAG 2.5.1).
    expect(screen.getByRole('button', { name: t.train.trueLabel })).toBeTruthy();
    await press(t.train.trueLabel);
    expect(r[0].correct).toBe(false);
  });

  it('ett rätt: rätt och fel', async () => {
    const card = cardById('AMM-HELMANTEL', 'single');
    const right = card.options.find((o) => o.id === card.answer)!.text;
    const wrong = card.options.find((o) => o.id !== card.answer)!.text;
    let r = await play(card);
    await press(right);
    expect(r[0].correct).toBe(true);
    expect(screen.getByRole('radio', { name: `${right}, ${t.train.correctMark}` })).toBeTruthy();
    r = await play(card);
    await press(wrong);
    expect(r[0].correct).toBe(false);
  });

  it('flera rätta: kräver alla rätta', async () => {
    const card = cardById('VAP-PAPPER', 'multi');
    let r = await play(card);
    for (const id of card.answers) await press(card.options.find((o) => o.id === id)!.text);
    await press(t.train.confirm);
    expect(r[0].correct).toBe(true);
    r = await play(card);
    await press(card.options.find((o) => o.id === card.answers[0])!.text);
    await press(t.train.confirm);
    expect(r[0].correct).toBe(false);
  });

  it('ordna: flytta med knappar', async () => {
    const card = cardById('AMM-KLASS', 'order');
    let r = await play(card);
    await press(t.train.confirm);
    // Startordningen är blandad och aldrig redan rätt.
    expect(r[0].correct).toBe(false);

    r = await play(card);
    // Bubbelsortera med knapparna tills ordningen är rätt.
    const order = shuffleAvoiding(
      card.items.map((i) => i.id),
      card.id,
      card.answer,
    );
    for (let pass = 0; pass < order.length; pass++) {
      for (let i = 0; i < order.length - 1; i++) {
        if (card.answer.indexOf(order[i]) > card.answer.indexOf(order[i + 1])) {
          const text = card.items.find((x) => x.id === order[i])!.text;
          await press(t.train.moveDown(text));
          [order[i], order[i + 1]] = [order[i + 1], order[i]];
        }
      }
    }
    await press(t.train.confirm);
    expect(r[0].correct).toBe(true);
  });

  it('sortera: varje sak i rätt hink', async () => {
    const card = cardById('EFT-VILTOLYCKA', 'sort');
    let r = await play(card);
    for (const item of card.items) {
      const bucket = card.buckets.find((b) => b.id === item.bucket)!;
      await press(t.train.sortTo(item.text, bucket.label));
    }
    await press(t.train.confirm);
    expect(r[0].correct).toBe(true);
    r = await play(card);
    for (const item of card.items) await press(t.train.sortTo(item.text, card.buckets[0].label));
    await press(t.train.confirm);
    expect(r[0].correct).toBe(false);
  });

  it('bild: platshållare och spelbara alternativ', async () => {
    const card = cardById('T-ART-ORRE', 'image-choice');
    let r = await play(card);
    expect(screen.getAllByLabelText(t.train.imageMissing).length).toBeGreaterThan(0);
    await press('Orre');
    expect(r[0].correct).toBe(true);
    r = await play(card);
    await press('Tjäder');
    expect(r[0].correct).toBe(false);
  });

  it('tryck på bilden utan träffzon rättas inte', async () => {
    const card = cardById('T-TRAFF-RADJUR', 'tap-image');
    const r = await play(card);
    expect(screen.getByText(t.train.hotspotMissing)).toBeTruthy();
    await press(t.train.continue);
    expect(r[0].correct).toBeNull();
  });

  it('skjut eller skjut inte', async () => {
    const card = cardById('T-SKJUT-SUGGA', 'shoot-or-not');
    let r = await play(card);
    await press(t.train.hold);
    expect(r[0].correct).toBe(true);
    r = await play(card);
    await press(t.train.shoot);
    expect(r[0].correct).toBe(false);
  });

  it('läte: platshållare och alternativ', async () => {
    const card = cardById('T-LATE-ORRE', 'sound');
    let r = await play(card);
    expect(screen.getAllByLabelText(t.train.soundMissing).length).toBeGreaterThan(0);
    await press('Orre');
    expect(r[0].correct).toBe(true);
    r = await play(card);
    await press('Trana');
    expect(r[0].correct).toBe(false);
  });
});
