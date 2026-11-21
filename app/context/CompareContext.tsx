import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useCatalog } from '@/lib/catalog-context';
import type { Product } from '@/types/commerce';

const STORAGE_KEY = 'sol.compare.v1';
const MAX_COMPARE = 3;

interface CompareContextValue {
  items: Product[];
  handles: string[];
  isComparing: (handle: string) => boolean;
  toggle: (handle: string) => void;
  clear: () => void;
  isFull: boolean;
  isVisible: boolean;
  setVisible: (visible: boolean) => void;
  tableOpen: boolean;
  openTable: () => void;
  closeTable: () => void;
}

const CompareContext = createContext<CompareContextValue | null>(null);

function readStoredHandles(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, MAX_COMPARE) : [];
  } catch {
    return [];
  }
}

export function CompareProvider({ children }: { children: ReactNode }) {
  const { products } = useCatalog();
  // Start empty on both server and client, then hydrate from storage after mount
  // so SSR markup and the first client render always match.
  const [handles, setHandles] = useState<string[]>([]);
  const [isVisible, setVisible] = useState(false);
  const [tableOpen, setTableOpen] = useState(false);
  const [ready, setReady] = useState(false);

  // Resolve from loader-provided Shopify products, not a service or local catalog.
  const items = useMemo(
    () => handles.map((handle) => products.find((product) => product.handle === handle)).filter((p): p is Product => Boolean(p)),
    [handles, products],
  );

  useEffect(() => {
    const stored = readStoredHandles();
    if (stored.length) {
      setHandles(stored);
      setVisible(true);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (handles.length === 0) {
      setVisible(false);
      setTableOpen(false);
    }
  }, [handles]);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(handles));
    } catch {
      /* ignore */
    }
  }, [handles, ready]);

  const toggle = useCallback((handle: string) => {
    setHandles((current) => {
      if (current.includes(handle)) return current.filter((item) => item !== handle);
      if (current.length >= MAX_COMPARE) return [...current.slice(1), handle];
      return [...current, handle];
    });
    setVisible(true);
  }, []);

  const clear = useCallback(() => {
    setHandles([]);
    setVisible(false);
    setTableOpen(false);
  }, []);

  const value = useMemo<CompareContextValue>(
    () => ({
      items,
      handles,
      isComparing: (handle: string) => handles.includes(handle),
      toggle,
      clear,
      isFull: handles.length >= MAX_COMPARE,
      isVisible,
      setVisible,
      tableOpen,
      openTable: () => setTableOpen(true),
      closeTable: () => setTableOpen(false),
    }),
    [items, handles, toggle, clear, isVisible, tableOpen],
  );

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>;
}

export function useCompare(): CompareContextValue {
  const context = useContext(CompareContext);
  if (!context) throw new Error('useCompare must be used within CompareProvider');
  return context;
}
