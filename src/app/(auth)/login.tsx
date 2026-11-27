import { useRef, useState } from 'react';
import { Text } from 'react-native';

import { cores } from '@/constants/theme';
import { Botao } from '@/presentation/components/Botao';
import { CampoTexto } from '@/presentation/components/CampoTexto';
import { MensagemErro, Tela } from '@/presentation/components/Tela';
import { useAuth } from '@/presentation/contexts/AuthContext';

export default function TelaLogin() {
  const { login } = useAuth();
  const enviando = useRef(false);
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);

  async function entrar() {
    if (enviando.current) return; // evita toque duplo
    enviando.current = true;
    setCarregando(true);
    setErro(null);
    try {
      await login(email, senha);
      // Sem navegação manual: o Stack.Protected troca para as rotas protegidas.
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Não foi possível entrar');
    } finally {
      enviando.current = false;
      setCarregando(false);
    }
  }

  return (
    <Tela titulo="Entrar" testID="tela-login">
      <Text style={{ color: cores.textoSecundario }}>Conta de demonstração: demo@prova.com / 123456</Text>
      <CampoTexto
        rotulo="E-mail"
        testID="campo-email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
      />
      <CampoTexto rotulo="Senha" testID="campo-senha" value={senha} onChangeText={setSenha} secureTextEntry />
      <MensagemErro texto={erro} testID="erro-login" />
      <Botao titulo="Entrar" testID="botao-entrar" onPress={() => void entrar()} carregando={carregando} />
    </Tela>
  );
}
