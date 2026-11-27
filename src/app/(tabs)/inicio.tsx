import { Text } from 'react-native';

import { cores } from '@/constants/theme';
import { Tela } from '@/presentation/components/Tela';
import { useAuth } from '@/presentation/contexts/AuthContext';

/** Placeholder da tela principal: substitua pela lista da entidade principal do app. */
export default function TelaInicio() {
  const { session } = useAuth();
  return (
    <Tela titulo="Início" testID="tela-inicio">
      <Text style={{ color: cores.texto }}>Olá, {session?.email}</Text>
    </Tela>
  );
}
