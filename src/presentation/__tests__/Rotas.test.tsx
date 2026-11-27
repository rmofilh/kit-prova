import { act, fireEvent } from '@testing-library/react-native';
import { router } from 'expo-router';
import { renderRouter, screen } from 'expo-router/testing-library';

import RootLayout from '../../app/_layout';
import AuthLayout from '../../app/(auth)/_layout';
import Login from '../../app/(auth)/login';
import TabsLayout from '../../app/(tabs)/_layout';
import Conta from '../../app/(tabs)/conta';
import Inicio from '../../app/(tabs)/inicio';
import Index from '../../app/index';

// O layout raiz usa a factory do runtime; no Jest ela é trocada pelos fakes em memória.
jest.mock('../../main/factories/makeAppProviders', () => ({
  makeAppProviders: () =>
    jest.requireActual('../../main/factories/makeFakeProviders').makeFakeProviders().bag,
}));

const rotas = {
  _layout: RootLayout,
  index: Index,
  '(auth)/_layout': AuthLayout,
  '(auth)/login': Login,
  '(tabs)/_layout': TabsLayout,
  '(tabs)/inicio': Inicio,
  '(tabs)/conta': Conta,
};

async function entrar() {
  await fireEvent.changeText(screen.getByTestId('campo-email'), 'demo@prova.com');
  await fireEvent.changeText(screen.getByTestId('campo-senha'), '123456');
  await fireEvent.press(screen.getByTestId('botao-entrar'));
}

describe('rotas protegidas (Stack.Protected)', () => {
  it('link direto para rota protegida sem sessão termina no login', async () => {
    const app = await renderRouter(rotas, { initialUrl: '/conta' });
    await screen.findByTestId('tela-login');
    expect(app.getPathname()).toBe('/login');
  });

  it('login libera as abas e logout volta a proteger', async () => {
    const app = await renderRouter(rotas, { initialUrl: '/' });
    await screen.findByTestId('tela-login');
    await entrar();
    expect(await screen.findByText('Olá, demo@prova.com')).toBeTruthy();
    expect(app.getPathname()).toBe('/inicio');

    await act(() => router.push('/conta'));
    await fireEvent.press(await screen.findByTestId('botao-sair'));
    await screen.findByTestId('tela-login');

    await act(() => router.push('/inicio'));
    expect(app.getPathname()).toBe('/login');
  });
});
