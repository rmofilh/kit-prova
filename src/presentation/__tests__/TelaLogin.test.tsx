import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';

import TelaLogin from '../../app/(auth)/login';
import { AuthContext } from '../contexts/AuthContext';

async function renderizar(login: jest.Mock) {
  await render(
    <AuthContext.Provider value={{ session: null, restaurando: false, login, logout: async () => {} }}>
      <TelaLogin />
    </AuthContext.Provider>,
  );
}

async function entrarCom(email: string, senha: string) {
  await fireEvent.changeText(screen.getByTestId('campo-email'), email);
  await fireEvent.changeText(screen.getByTestId('campo-senha'), senha);
  await fireEvent.press(screen.getByTestId('botao-entrar'));
}

describe('TelaLogin', () => {
  it('envia e-mail e senha para o contexto', async () => {
    const login = jest.fn(async () => {});
    await renderizar(login);
    await entrarCom('demo@prova.com', '123456');
    await waitFor(() => expect(login).toHaveBeenCalledWith('demo@prova.com', '123456'));
    expect(screen.queryByTestId('erro-login')).toBeNull();
  });

  it('mostra a mensagem do erro', async () => {
    const login = jest.fn(async () => {
      throw new Error('E-mail ou senha incorretos');
    });
    await renderizar(login);
    await entrarCom('demo@prova.com', 'errada');
    expect(await screen.findByText('E-mail ou senha incorretos')).toBeTruthy();
  });
});
