import { act, screen, userEvent } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import { checklistStore } from '@/features/prepare/checklistStore';
import { filterPackages } from '@/features/prepare/data';
import { NewThisYearScreen } from '@/features/prepare/NewThisYearScreen';
import { PackageScreen } from '@/features/prepare/PackageScreen';
import { PrepareScreen } from '@/features/prepare/PrepareScreen';
import { YearRoundScreen } from '@/features/prepare/YearRoundScreen';
import { mockNewThisYear, mockPackages } from '@/mock/prepare';
import { t } from '@/text';

const pkg = mockPackages[0];

afterEach(() => act(() => checklistStore.reset()));

describe('Inför, paketlistan', () => {
  it('visar paket med mätare och länkar vidare', async () => {
    await renderRouter({ index: () => <PrepareScreen /> });
    expect(screen.getByRole('header', { name: t.prepare.title })).toBeTruthy();
    expect(screen.getAllByRole('progressbar')).toHaveLength(mockPackages.length);
    expect(
      screen.getByRole('link', { name: new RegExp(t.prepare.links.newThisYear) }),
    ).toBeTruthy();
    expect(screen.getByRole('link', { name: new RegExp(t.prepare.links.yearRound) })).toBeTruthy();
    expect(screen.getByText(t.mock.notice)).toBeTruthy();
  });

  it('filtrerar med chips', async () => {
    await renderRouter({ index: () => <PrepareScreen /> });
    const user = userEvent.setup();
    const dog = screen.getByRole('checkbox', { name: t.prepare.filters.dog });
    await user.press(dog);
    expect(dog.props.accessibilityState).toMatchObject({ checked: true });
    const shown = filterPackages(mockPackages, ['dog']);
    expect(screen.getAllByRole('progressbar')).toHaveLength(shown.length);
    expect(screen.queryByText(mockPackages[1].title)).toBeNull();
  });
});

describe('Inför, paketsidan', () => {
  it('visar redo-mätare, antal frågor och träningsknapp', async () => {
    await renderRouter({ index: () => <PackageScreen id={pkg.id} /> });
    expect(screen.getByRole('header', { name: pkg.title })).toBeTruthy();
    expect(screen.getByText(t.prepare.ready(70))).toBeTruthy();
    expect(screen.getByText(t.prepare.questions(pkg.progress.total))).toBeTruthy();
    expect(screen.getByRole('link', { name: t.prepare.detail.train })).toBeTruthy();
    expect(screen.getByRole('header', { name: t.prepare.detail.checklist })).toBeTruthy();
    expect(screen.getByRole('header', { name: t.prepare.detail.shootingLog })).toBeTruthy();
  });

  it('träningsknappen leder till rundan med paketet', async () => {
    await renderRouter(
      { index: () => <PackageScreen id={pkg.id} />, 'trana/runda': () => null },
      { initialUrl: '/' },
    );
    const user = userEvent.setup();
    await user.press(screen.getByRole('link', { name: t.prepare.detail.train }));
    expect(screen).toHavePathname('/trana/runda');
    expect(screen).toHaveSearchParams({ paket: pkg.id });
  });

  it('kryssar i och ur en punkt i checklistan', async () => {
    await renderRouter({ index: () => <PackageScreen id={pkg.id} /> });
    const user = userEvent.setup();
    // Namnet matchas löst: Checkbox lägger till bocken i namnet när den är ikryssad.
    const name = new RegExp(pkg.checklist[0].label);
    const box = screen.getByRole('checkbox', { name });
    expect(box.props.accessibilityState).toMatchObject({ checked: false });
    await user.press(box);
    expect(screen.getByRole('checkbox', { name }).props.accessibilityState).toMatchObject({
      checked: true,
    });
    expect(screen.getByText(t.prepare.detail.checklistDone(1, pkg.checklist.length))).toBeTruthy();
    expect(checklistStore.isChecked(pkg.id, pkg.checklist[0].id)).toBe(true);
    await user.press(screen.getByRole('checkbox', { name }));
    expect(checklistStore.isChecked(pkg.id, pkg.checklist[0].id)).toBe(false);
  });

  it('visar tomt läge för okänt paket', async () => {
    await renderRouter({ index: () => <PackageScreen id="finns-inte" /> });
    expect(screen.getByRole('header', { name: t.prepare.detail.notFound })).toBeTruthy();
  });

  it('rutten /infor/[id] läser id', async () => {
    await renderRouter(
      { 'infor/[id]': () => <PackageScreen id={pkg.id} /> },
      { initialUrl: `/infor/${pkg.id}` },
    );
    expect(screen).toHavePathname(`/infor/${pkg.id}`);
    expect(screen.getByRole('header', { name: pkg.title })).toBeTruthy();
  });
});

describe('Inför, checklistbutiken', () => {
  it('meddelar prenumeranter', () => {
    const listener = jest.fn();
    const off = checklistStore.subscribe(listener);
    checklistStore.toggle('p', 'a');
    expect(listener).toHaveBeenCalledTimes(1);
    expect(checklistStore.isChecked('p', 'a')).toBe(true);
    off();
    checklistStore.toggle('p', 'a');
    expect(listener).toHaveBeenCalledTimes(1);
  });
});

describe('Inför, Nytt i år och Året runt', () => {
  it('Nytt i år är märkt som låtsas och saknar källa', async () => {
    await renderRouter({ index: () => <NewThisYearScreen /> });
    expect(screen.getAllByText(t.mock.badge)).toHaveLength(mockNewThisYear.length);
    expect(screen.getAllByText(t.prepare.newThisYear.sourceMissing)).toHaveLength(
      mockNewThisYear.length,
    );
  });

  it('Året runt visar tolv månader och markerar nuvarande', async () => {
    await renderRouter({ index: () => <YearRoundScreen now={new Date(2026, 10, 30)} /> });
    for (const m of t.prepare.yearRound.months) {
      expect(screen.getByText(m)).toBeTruthy();
    }
    expect(
      screen.getByRole('header', { name: t.prepare.yearRound.currentLabel('November') }),
    ).toBeTruthy();
    expect(screen.getByText(t.prepare.yearRound.current)).toBeTruthy();
  });
});
