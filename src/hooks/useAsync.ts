import { useEffect, useState, type DependencyList } from 'react';

interface AsyncState<T> {
  data: T;
  loading: boolean;
}

/** Tiny async primitive shared by all commerce hooks. */
export function useAsync<T>(
  factory: () => Promise<T>,
  deps: DependencyList,
  initialValue: T,
): AsyncState<T> {
  const [state, setState] = useState<AsyncState<T>>({ data: initialValue, loading: true });

  useEffect(() => {
    let active = true;
    setState((current) => ({ ...current, loading: true }));
    factory().then((data) => {
      if (active) setState({ data, loading: false });
    });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return state;
}
