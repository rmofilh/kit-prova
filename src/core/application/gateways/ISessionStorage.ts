import type { Sessao } from './IAuthGateway';

/** Onde a sessão fica guardada no aparelho. Runtime: expo-secure-store. Testes: memória. */
export interface ISessionStorage {
  salvar(sessao: Sessao): Promise<void>;
  carregar(): Promise<Sessao | null>;
  limpar(): Promise<void>;
}
