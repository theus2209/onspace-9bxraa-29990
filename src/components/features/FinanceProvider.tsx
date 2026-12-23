import { createContext, useContext, type ReactNode } from 'react';
import { useFinanceStore } from '@/hooks/useFinanceStore';

const FinanceContext = createContext<ReturnType<typeof useFinanceStore> | null>(null);
interface FinanceProviderProps { children: ReactNode }
export default function FinanceProvider({ children }: FinanceProviderProps) {
  const store = useFinanceStore();
  return <FinanceContext.Provider value={store}>{children}</FinanceContext.Provider>;
}
export function useFinance() {
  const context = useContext(FinanceContext);
  if (!context) throw new Error('FinanceProvider não encontrado.');
  return context;
}
