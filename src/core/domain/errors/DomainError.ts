/** Base dos erros de regra de negócio. Crie um erro específico por entidade/VO (ex.: PedidoInvalidoError). */
export class DomainError extends Error {
  constructor(message: string) {
    super(message);
    this.name = new.target.name;
  }
}

export class EmailInvalidoError extends DomainError {}
