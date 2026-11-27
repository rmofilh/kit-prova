import { createContext, type ReactNode, useContext } from 'react';

import type { ProviderBag } from '@/main/factories/ProviderBag';

const ServicesContext = createContext<ProviderBag | null>(null);

/** Provider Pattern: entrega os casos de uso montados na factory para toda a árvore. */
export function ServicesProvider({ providers, children }: { providers: ProviderBag; children: ReactNode }) {
  return <ServicesContext.Provider value={providers}>{children}</ServicesContext.Provider>;
}

export function useServices(): ProviderBag {
  const bag = useContext(ServicesContext);
  if (!bag) throw new Error('useServices fora do ServicesProvider');
  return bag;
}
