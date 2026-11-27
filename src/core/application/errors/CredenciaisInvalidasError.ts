export class CredenciaisInvalidasError extends Error {
  constructor(message = 'E-mail ou senha incorretos') {
    super(message);
    this.name = 'CredenciaisInvalidasError';
  }
}
