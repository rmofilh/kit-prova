import type { IIdGenerator } from '../../core/application/gateways/IIdGenerator';

/** Fake determinístico para testes: UUIDs v4 válidos e previsíveis. */
export class SequentialIdGenerator implements IIdGenerator {
  private n = 0;

  gerar(): string {
    this.n += 1;
    return `00000000-0000-4000-8000-${this.n.toString(16).padStart(12, '0')}`;
  }
}
