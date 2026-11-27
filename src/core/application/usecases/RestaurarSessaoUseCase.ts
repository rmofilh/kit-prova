import type { Sessao } from '../gateways/IAuthGateway';
import type { ISessionStorage } from '../gateways/ISessionStorage';

/** Na abertura do app: devolve a sessão guardada (funciona offline) ou null. */
export class RestaurarSessaoUseCase {
  constructor(private readonly sessoes: ISessionStorage) {}

  async execute(): Promise<Sessao | null> {
    try {
      return await this.sessoes.carregar();
    } catch {
      await this.sessoes.limpar();
      return null;
    }
  }
}
