import { useSyncExternalStore } from 'react';

/** Sparade frågor. I minnet tills lagringstjänsten finns. */
type Listener = () => void;

let saved: readonly string[] = [];
const listeners = new Set<Listener>();

function emit() {
  for (const l of listeners) l();
}

export const savedStore = {
  getAll(): readonly string[] {
    return saved;
  },
  has(id: string): boolean {
    return saved.includes(id);
  },
  add(id: string) {
    if (!saved.includes(id)) {
      saved = [...saved, id];
      emit();
    }
  },
  remove(id: string) {
    if (saved.includes(id)) {
      saved = saved.filter((x) => x !== id);
      emit();
    }
  },
  toggle(id: string) {
    if (saved.includes(id)) savedStore.remove(id);
    else savedStore.add(id);
  },
  clear() {
    saved = [];
    emit();
  },
  subscribe(listener: Listener): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};

export function useSaved(): readonly string[] {
  return useSyncExternalStore(savedStore.subscribe, savedStore.getAll, savedStore.getAll);
}
