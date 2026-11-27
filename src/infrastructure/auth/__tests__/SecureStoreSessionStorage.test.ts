import { secureStoreDeTeste } from '../../../test-support/mocks/expoSecureStore';
import { SecureStoreSessionStorage } from '../SecureStoreSessionStorage';

describe('SecureStoreSessionStorage (adapter com expo-secure-store mockado)', () => {
  beforeEach(() => secureStoreDeTeste.limpar());

  it('salva, recupera e limpa a sessão', async () => {
    const storage = new SecureStoreSessionStorage();
    const sessao = { usuarioId: 'u1', email: 'a@b.com', token: 't1' };

    await storage.salvar(sessao);
    expect(await storage.carregar()).toEqual(sessao);

    await storage.limpar();
    expect(await storage.carregar()).toBeNull();
    expect(secureStoreDeTeste.valores().size).toBe(0);
  });
});
