// Dublês dos módulos nativos usados nos testes. Acrescente aqui os mocks de expo-camera,
// expo-location, expo-image-picker etc. quando o app passar a usá-los
// (modelos em ../ref-ate/src/test-support/mocks/).

jest.mock('expo-secure-store', () => jest.requireActual('./src/test-support/mocks/expoSecureStore'));

jest.mock('expo-crypto', () => {
  const crypto = jest.requireActual('crypto');
  return {
    randomUUID: jest.fn(() => crypto.randomUUID()),
    getRandomBytes: jest.fn((tamanho) => new Uint8Array(crypto.randomBytes(tamanho))),
  };
});
