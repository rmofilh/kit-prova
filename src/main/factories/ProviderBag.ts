import type { IIdGenerator } from '../../core/application/gateways/IIdGenerator';
import type { LoginUseCase } from '../../core/application/usecases/LoginUseCase';
import type { LogoutUseCase } from '../../core/application/usecases/LogoutUseCase';
import type { RestaurarSessaoUseCase } from '../../core/application/usecases/RestaurarSessaoUseCase';

/**
 * Tudo o que a UI pode usar, montado no composition root.
 * Ao criar um caso de uso novo: acrescente aqui e nas duas factories (fake e app).
 */
export interface ProviderBag {
  ids: IIdGenerator;
  useCases: {
    login: LoginUseCase;
    logout: LogoutUseCase;
    restaurarSessao: RestaurarSessaoUseCase;
  };
}
