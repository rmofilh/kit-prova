import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import type { Sessao } from '@/core/application/gateways/IAuthGateway';
import { useServices } from './ServicesContext';

export interface AuthCtx {
  session: Sessao | null;
  /** true enquanto a sessão guardada é lida na abertura do app. */
  restaurando: boolean;
  login(email: string, senha: string): Promise<void>;
  logout(): Promise<void>;
}

export const AuthContext = createContext<AuthCtx>({
  session: null,
  restaurando: false,
  login: async () => {},
  logout: async () => {},
});

/** Provider fino: só liga os casos de uso ao ciclo de vida do React (sem regra de negócio). */
export function AuthProvider({ children }: { children: ReactNode }) {
  const { useCases } = useServices();
  const [session, setSession] = useState<Sessao | null>(null);
  const [restaurando, setRestaurando] = useState(true);

  useEffect(() => {
    let ativo = true;
    useCases.restaurarSessao
      .execute()
      .then((s) => ativo && setSession(s))
      .finally(() => ativo && setRestaurando(false));
    return () => {
      ativo = false;
    };
  }, [useCases]);

  const login = useCallback(
    async (email: string, senha: string) => {
      setSession(await useCases.login.execute({ email, senha }));
    },
    [useCases],
  );

  const logout = useCallback(async () => {
    try {
      await useCases.logout.execute();
    } finally {
      setSession(null);
    }
  }, [useCases]);

  const value = useMemo(() => ({ session, restaurando, login, logout }), [session, restaurando, login, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthCtx {
  return useContext(AuthContext);
}
