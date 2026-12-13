import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { Product } from '../data/products';
import ProductQuickView from './ProductQuickView';

type QuickViewContextValue = {
  open: (product: Product) => void;
};

const QuickViewContext = createContext<QuickViewContextValue>({ open: () => undefined });

export function useQuickView() {
  return useContext(QuickViewContext);
}

export function QuickViewProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<Product | null>(null);

  const open = useCallback((product: Product) => setActive(product), []);
  const close = useCallback(() => setActive(null), []);

  const value = useMemo(() => ({ open }), [open]);

  return (
    <QuickViewContext.Provider value={value}>
      {children}
      <ProductQuickView product={active} onClose={close} />
    </QuickViewContext.Provider>
  );
}
