export interface Sessao {
  usuarioId: string;
  email: string;
  token: string;
}

/** Porta de autenticação. Implementações: FakeAuthGateway (demo/testes) e, se pedido, SupabaseAuthGateway. */
export interface IAuthGateway {
  login(email: string, senha: string): Promise<Sessao>;
  logout(): Promise<void>;
}
