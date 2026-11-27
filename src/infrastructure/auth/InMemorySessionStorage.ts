import type { Sessao } from '../../core/application/gateways/IAuthGateway';
import type { ISessionStorage } from '../../core/application/gateways/ISessionStorage';

/** Fake em memória para testes. */
export class InMemorySessionStorage implements ISessionStorage {
  constructor(private sessao: Sessao | null = null) {}

  async salvar(sessao: Sessao): Promise<void> {
    this.sessao = { ...sessao };
  }

  async carregar(): Promise<Sessao | null> {
    return this.sessao ? { ...this.sessao } : null;
  }

  async limpar(): Promise<void> {
    this.sessao = null;
  }
}
