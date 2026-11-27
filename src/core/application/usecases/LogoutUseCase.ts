import type { IAuthGateway } from '../gateways/IAuthGateway';
import type { ISessionStorage } from '../gateways/ISessionStorage';

export class LogoutUseCase {
  constructor(
    private readonly auth: IAuthGateway,
    private readonly sessoes: ISessionStorage,
  ) {}

  async execute(): Promise<void> {
    // A sessão local sai mesmo se o servidor falhar (logout funciona offline).
    try {
      await this.auth.logout();
    } finally {
      await this.sessoes.limpar();
    }
  }
}
