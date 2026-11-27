import { LoginUseCase } from '../../core/application/usecases/LoginUseCase';
import { LogoutUseCase } from '../../core/application/usecases/LogoutUseCase';
import { RestaurarSessaoUseCase } from '../../core/application/usecases/RestaurarSessaoUseCase';
import type { Sessao } from '../../core/application/gateways/IAuthGateway';
import { FakeAuthGateway } from '../../infrastructure/auth/FakeAuthGateway';
import { InMemorySessionStorage } from '../../infrastructure/auth/InMemorySessionStorage';
import { SequentialIdGenerator } from '../../infrastructure/device/SequentialIdGenerator';
import type { ProviderBag } from './ProviderBag';

/** Composition root dos TESTES: tudo em memória. Nunca importar em src/app (teste de arquitetura). */
export function makeFakeProviders(opcoes: { sessaoInicial?: Sessao | null } = {}) {
  const auth = new FakeAuthGateway();
  const sessoes = new InMemorySessionStorage(opcoes.sessaoInicial ?? null);
  const ids = new SequentialIdGenerator();

  const bag: ProviderBag = {
    ids,
    useCases: {
      login: new LoginUseCase(auth, sessoes),
      logout: new LogoutUseCase(auth, sessoes),
      restaurarSessao: new RestaurarSessaoUseCase(sessoes),
    },
  };
  return { bag, sessoes };
}
