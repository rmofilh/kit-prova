import { LoginUseCase } from '../../core/application/usecases/LoginUseCase';
import { LogoutUseCase } from '../../core/application/usecases/LogoutUseCase';
import { RestaurarSessaoUseCase } from '../../core/application/usecases/RestaurarSessaoUseCase';
import { FakeAuthGateway } from '../../infrastructure/auth/FakeAuthGateway';
import { SecureStoreSessionStorage } from '../../infrastructure/auth/SecureStoreSessionStorage';
import { CryptoIdGenerator } from '../../infrastructure/device/CryptoIdGenerator';
import type { ProviderBag } from './ProviderBag';

/**
 * Composition root do RUNTIME (injeção de dependência pelo construtor).
 * Trocar a persistência (memória → SQLite → Supabase) muda só este arquivo.
 *
 * Para SQLite: const db = abrirBanco(); new SQLiteXRepository(db) — ver
 * infrastructure/database/sqlite/abrirBanco.ts.
 */
export function makeAppProviders(): ProviderBag {
  const auth = new FakeAuthGateway();
  const sessoes = new SecureStoreSessionStorage();
  const ids = new CryptoIdGenerator();

  return {
    ids,
    useCases: {
      login: new LoginUseCase(auth, sessoes),
      logout: new LogoutUseCase(auth, sessoes),
      restaurarSessao: new RestaurarSessaoUseCase(sessoes),
    },
  };
}
