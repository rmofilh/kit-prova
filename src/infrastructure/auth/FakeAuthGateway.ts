import { CredenciaisInvalidasError } from '../../core/application/errors/CredenciaisInvalidasError';
import type { IAuthGateway, Sessao } from '../../core/application/gateways/IAuthGateway';

/** Conta de demonstração do app (troque por SupabaseAuthGateway se a prova pedir backend). */
export const CONTA_DEMO = {
  email: 'demo@prova.com',
  senha: '123456',
  usuarioId: 'a1111111-1111-4111-8111-111111111111',
};

export class FakeAuthGateway implements IAuthGateway {
  constructor(
    private readonly usuarios = new Map<string, { senha: string; usuarioId: string }>([
      [CONTA_DEMO.email, { senha: CONTA_DEMO.senha, usuarioId: CONTA_DEMO.usuarioId }],
    ]),
  ) {}

  async login(email: string, senha: string): Promise<Sessao> {
    const usuario = this.usuarios.get(email.trim().toLowerCase());
    if (!usuario || usuario.senha !== senha) throw new CredenciaisInvalidasError();
    return { usuarioId: usuario.usuarioId, email, token: `fake-token-${usuario.usuarioId}` };
  }

  async logout(): Promise<void> {}
}
