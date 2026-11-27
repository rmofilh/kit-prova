import { Email } from '../../domain/value-objects/Email';
import { CredenciaisInvalidasError } from '../errors/CredenciaisInvalidasError';
import type { IAuthGateway, Sessao } from '../gateways/IAuthGateway';
import type { ISessionStorage } from '../gateways/ISessionStorage';

/** Use case: uma intenção de negócio, dependências por interface, um método execute. */
export class LoginUseCase {
  constructor(
    private readonly auth: IAuthGateway,
    private readonly sessoes: ISessionStorage,
  ) {}

  async execute(input: { email: string; senha: string }): Promise<Sessao> {
    const email = Email.criar(input.email);
    if (!input.senha) throw new CredenciaisInvalidasError('Informe a senha');
    const sessao = await this.auth.login(email.valor, input.senha);
    await this.sessoes.salvar(sessao);
    return sessao;
  }
}
