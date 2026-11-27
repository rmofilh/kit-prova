import * as SecureStore from 'expo-secure-store';

import type { Sessao } from '../../core/application/gateways/IAuthGateway';
import type { ISessionStorage } from '../../core/application/gateways/ISessionStorage';

const CHAVE = 'sessao';

/**
 * Sessão guardada cifrada pelo sistema (Keychain no iOS, Keystore no Android).
 * Limite prático de ~2 KB por valor: para a sessão grande do Supabase use o padrão
 * LargeSecureStore (ver ../ref-ate/src/infrastructure/auth/ArmazenamentoCifradoDeSessao.ts).
 */
export class SecureStoreSessionStorage implements ISessionStorage {
  async salvar(sessao: Sessao): Promise<void> {
    await SecureStore.setItemAsync(CHAVE, JSON.stringify(sessao));
  }

  async carregar(): Promise<Sessao | null> {
    const bruto = await SecureStore.getItemAsync(CHAVE);
    return bruto ? (JSON.parse(bruto) as Sessao) : null;
  }

  async limpar(): Promise<void> {
    await SecureStore.deleteItemAsync(CHAVE);
  }
}
