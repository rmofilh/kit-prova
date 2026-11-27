import { Text } from 'react-native';

import { cores } from '@/constants/theme';
import { Botao } from '@/presentation/components/Botao';
import { Tela } from '@/presentation/components/Tela';
import { useAuth } from '@/presentation/contexts/AuthContext';

export default function TelaConta() {
  const { session, logout } = useAuth();
  return (
    <Tela titulo="Conta" testID="tela-conta">
      <Text style={{ color: cores.texto }}>{session?.email}</Text>
      <Botao titulo="Sair" variante="perigo" testID="botao-sair" onPress={() => void logout()} />
    </Tela>
  );
}
