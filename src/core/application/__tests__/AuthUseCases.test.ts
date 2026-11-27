import { CredenciaisInvalidasError } from '../errors/CredenciaisInvalidasError';
import type { IAuthGateway } from '../gateways/IAuthGateway';
import { LoginUseCase } from '../usecases/LoginUseCase';
import { LogoutUseCase } from '../usecases/LogoutUseCase';
import { RestaurarSessaoUseCase } from '../usecases/RestaurarSessaoUseCase';
import { EmailInvalidoError } from '../../domain/errors/DomainError';
import { CONTA_DEMO, FakeAuthGateway } from '../../../infrastructure/auth/FakeAuthGateway';
import { InMemorySessionStorage } from '../../../infrastructure/auth/InMemorySessionStorage';

function montar() {
  const auth = new FakeAuthGateway();
  const sessoes = new InMemorySessionStorage();
  return {
    auth,
    sessoes,
    login: new LoginUseCase(auth, sessoes),
    logout: new LogoutUseCase(auth, sessoes),
    restaurar: new RestaurarSessaoUseCase(sessoes),
  };
}

describe('casos de uso de autenticação', () => {
  it('login válido devolve e guarda a sessão', async () => {
    const { login, sessoes } = montar();
    const sessao = await login.execute({ email: ' DEMO@prova.com ', senha: CONTA_DEMO.senha });
    expect(sessao.usuarioId).toBe(CONTA_DEMO.usuarioId);
    expect(await sessoes.carregar()).toEqual(sessao);
  });

  it('senha errada não guarda sessão', async () => {
    const { login, sessoes } = montar();
    await expect(login.execute({ email: CONTA_DEMO.email, senha: 'errada' })).rejects.toThrow(
      CredenciaisInvalidasError,
    );
    expect(await sessoes.carregar()).toBeNull();
  });

  it('valida e-mail (value object) e senha antes de chamar o gateway', async () => {
    const auth: IAuthGateway = { login: jest.fn(), logout: jest.fn() };
    const login = new LoginUseCase(auth, new InMemorySessionStorage());
    await expect(login.execute({ email: 'invalido', senha: '1' })).rejects.toThrow(EmailInvalidoError);
    await expect(login.execute({ email: 'a@b.com', senha: '' })).rejects.toThrow('Informe a senha');
    expect(auth.login).not.toHaveBeenCalled();
  });

  it('logout limpa a sessão mesmo se o servidor falhar', async () => {
    const sessoes = new InMemorySessionStorage({ usuarioId: 'u', email: 'a@b.com', token: 't' });
    const auth: IAuthGateway = {
      login: jest.fn(),
      logout: jest.fn().mockRejectedValue(new Error('sem rede')),
    };
    await expect(new LogoutUseCase(auth, sessoes).execute()).rejects.toThrow('sem rede');
    expect(await sessoes.carregar()).toBeNull();
  });

  it('restaurar devolve a sessão guardada ou null', async () => {
    const { login, restaurar } = montar();
    expect(await restaurar.execute()).toBeNull();
    await login.execute({ email: CONTA_DEMO.email, senha: CONTA_DEMO.senha });
    expect(await restaurar.execute()).toMatchObject({ email: CONTA_DEMO.email });
  });
});
