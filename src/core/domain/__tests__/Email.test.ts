import { EmailInvalidoError } from '../errors/DomainError';
import { Email } from '../value-objects/Email';

describe('Email (value object)', () => {
  it('normaliza espaços e maiúsculas', () => {
    expect(Email.criar('  Fulano@Email.COM ').valor).toBe('fulano@email.com');
  });

  it('rejeita vazio e formato inválido', () => {
    expect(() => Email.criar('   ')).toThrow(EmailInvalidoError);
    expect(() => Email.criar('sem-arroba.com')).toThrow('E-mail inválido');
  });

  it('compara por valor, não por referência', () => {
    expect(Email.criar('a@b.com').igual(Email.criar('A@B.com'))).toBe(true);
  });
});
