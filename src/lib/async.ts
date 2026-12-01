import { useEffect, useState, type DependencyList } from 'react';

/** Hämtar ett värde från en tjänst. `undefined` medan det laddar. */
export function useAsync<T>(load: () => Promise<T>, deps: DependencyList): T | undefined {
  const state = useAsyncState(load, deps);
  return state.data;
}

export type AsyncState<T> =
  | { status: 'loading'; data: undefined }
  | { status: 'done'; data: T }
  | { status: 'error'; data: undefined; error: unknown };

/** Som `useAsync`, men med läge och fel. Gamla svar kastas om beroendena ändras. */
export function useAsyncState<T>(load: () => Promise<T>, deps: DependencyList): AsyncState<T> {
  const [state, setState] = useState<AsyncState<T>>({ status: 'loading', data: undefined });
  useEffect(() => {
    let active = true;
    load().then(
      (data) => active && setState({ status: 'done', data }),
      (error: unknown) => active && setState({ status: 'error', data: undefined, error }),
    );
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return state;
}
