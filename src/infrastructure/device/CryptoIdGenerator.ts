import * as Crypto from 'expo-crypto';

import type { IIdGenerator } from '../../core/application/gateways/IIdGenerator';

export class CryptoIdGenerator implements IIdGenerator {
  gerar(): string {
    return Crypto.randomUUID();
  }
}
