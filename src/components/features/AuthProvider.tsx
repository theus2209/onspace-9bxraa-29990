import { createContext, useContext, type ReactNode } from 'react';
import { useAuthState } from '@/hooks/useAuthState';

const AuthContext = createContext<ReturnType<typeof useAuthState> | null>(null);
interface AuthProviderProps { children: ReactNode }
export default function AuthProvider({ children }: AuthProviderProps) {
  const auth = useAuthState();
  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
}
export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error('AuthProvider não encontrado.');
  return auth;
}
