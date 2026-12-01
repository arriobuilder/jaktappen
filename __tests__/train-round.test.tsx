import { fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import { CARD_KINDS } from '@/content/types';
import {
  RoundScreen,
  SavedScreen,
  TrainHome,
  requestFromParams,
  savedStore,
} from '@/features/train';
import { clearTracked, trackedEvents } from '@/features/train/track';
import { t } from '@/text';

beforeEach(() => {
  savedStore.clear();
  clearTracked();
});

describe('Träna', () => {
  it('startsidan har rubrik, kategorier, alla format och sparade', async () => {
    await renderRouter({ index: () => <TrainHome /> });
    expect(await screen.findByRole('header', { name: t.train.title })).toBeTruthy();
    expect(await screen.findByRole('checkbox', { name: t.train.categories.vapen })).toBeTruthy();
    expect(screen.getByRole('link', { name: t.train.startMixed })).toBeTruthy();
    expect(screen.getByText(t.train.savedEmpty)).toBeTruthy();
  });

  it('runda med alla format går hela vägen till sammanfattningen', async () => {
    await renderRouter({ index: () => <RoundScreen request={{ mode: 'all-formats' }} /> });
    const total = CARD_KINDS.length;
    expect(await screen.findByText(t.train.progress(1, total))).toBeTruthy();
    expect(screen.getByRole('progressbar', { name: t.train.progressLabel(1, total) })).toBeTruthy();

    // Första kortet är sant/falskt. Svara och spara.
    await fireEvent.press(screen.getByRole('button', { name: t.train.falseLabel }));
    expect(await screen.findByText(t.train.right)).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: t.train.save }));
    expect(savedStore.getAll()).toHaveLength(1);

    for (let i = 1; i < total; i++) {
      await fireEvent.press(screen.getByRole('button', { name: t.train.next }));
      expect(await screen.findByText(t.train.progress(i + 1, total))).toBeTruthy();
    }
    await fireEvent.press(screen.getByRole('button', { name: t.train.finish }));

    expect(await screen.findByRole('header', { name: t.train.summaryTitle })).toBeTruthy();
    expect(screen.getByText(t.train.summaryScore(1, 1))).toBeTruthy();
    expect(screen.getByRole('header', { name: t.train.moreOfQuestion })).toBeTruthy();

    await fireEvent.press(screen.getByRole('checkbox', { name: t.train.kinds.sort }));
    expect(trackedEvents().some((e) => e.name === 'more_of_answered')).toBe(true);
    expect(screen.getByText(t.train.moreOfThanks)).toBeTruthy();
  });

  it('paket filtrerar på kortens paket', async () => {
    await renderRouter({
      index: () => <RoundScreen request={requestFromParams({ paket: 'finns-inte' }, [])} />,
    });
    expect(await screen.findByText(t.train.noCards)).toBeTruthy();
  });

  it('läser parametrar', () => {
    expect(requestFromParams({ paket: 'p1' }, [])).toEqual({ mode: 'package', packageId: 'p1' });
    expect(requestFromParams({ typ: 'alla-format' }, [])).toEqual({ mode: 'all-formats' });
    expect(requestFromParams({ kategori: 'vapen,okand' }, [])).toEqual({
      mode: 'mixed',
      categories: ['vapen'],
    });
  });

  it('sparade frågor visas och kan tas bort', async () => {
    savedStore.add('VAP-DAMPARE');
    await renderRouter({ index: () => <SavedScreen /> });
    const remove = await screen.findByRole('button', { name: /^Ta bort .* från sparade$/ });
    await fireEvent.press(remove);
    expect(savedStore.getAll()).toHaveLength(0);
    expect(await screen.findByText(t.train.savedEmpty)).toBeTruthy();
  });
});
