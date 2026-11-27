import { EmailInvalidoError } from '../errors/DomainError';

/** Value Object: imutável, sem identidade, validado na criação. Modelo para os VOs do app. */
export class Email {
  private constructor(readonly valor: string) {}

  static criar(valor: string): Email {
    const normalizado = valor.trim().toLowerCase();
    if (!normalizado) throw new EmailInvalidoError('Informe o e-mail');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizado)) {
      throw new EmailInvalidoError('E-mail inválido');
    }
    return new Email(normalizado);
  }

  igual(outro: Email): boolean {
    return this.valor === outro.valor;
  }

  toString(): string {
    return this.valor;
  }
}
