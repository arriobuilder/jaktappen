import { createExternalStore, useStore } from '@/lib/externalStore';

/** Ikryssade punkter per paket: { paketId: { punktId: true } }. Sparas inte än. */
export type ChecklistState = Readonly<Record<string, Readonly<Record<string, boolean>>>>;

const store = createExternalStore<ChecklistState>({});

export const checklistStore = {
  get: store.get,
  subscribe: store.subscribe,
  reset: store.reset,
  isChecked: (packageId: string, itemId: string) => !!store.get()[packageId]?.[itemId],
  setChecked: (packageId: string, itemId: string, checked: boolean) =>
    store.set((prev) => ({ ...prev, [packageId]: { ...prev[packageId], [itemId]: checked } })),
  toggle: (packageId: string, itemId: string) =>
    checklistStore.setChecked(packageId, itemId, !checklistStore.isChecked(packageId, itemId)),
};

const empty: Readonly<Record<string, boolean>> = {};

export function useChecklist(packageId: string): Readonly<Record<string, boolean>> {
  return useStore(store)[packageId] ?? empty;
}
