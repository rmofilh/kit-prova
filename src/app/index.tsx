import { Redirect } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';

import { cores } from '@/constants/theme';
import { useAuth } from '@/presentation/contexts/AuthContext';

export default function Index() {
  const { session, restaurando } = useAuth();
  // Enquanto lê a sessão guardada, não manda para o login (evita piscar a tela).
  if (restaurando) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: cores.fundo }}>
        <ActivityIndicator accessibilityLabel="Carregando" color={cores.primaria} />
      </View>
    );
  }
  return <Redirect href={session ? '/inicio' : '/login'} />;
}
