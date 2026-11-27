import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { cores, espaco } from '@/constants/theme';

/** Moldura padrão de tela: área segura, rolagem, teclado e título opcional. */
export function Tela({ titulo, children, testID }: { titulo?: string; children: ReactNode; testID?: string }) {
  return (
    <SafeAreaView style={estilos.area} edges={['top', 'left', 'right']}>
      <KeyboardAvoidingView style={estilos.area} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={estilos.conteudo} keyboardShouldPersistTaps="handled" testID={testID}>
          {titulo ? (
            <Text accessibilityRole="header" style={estilos.titulo}>
              {titulo}
            </Text>
          ) : null}
          <View style={estilos.corpo}>{children}</View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export function MensagemErro({ texto, testID }: { texto: string | null; testID?: string }) {
  if (!texto) return null;
  return (
    <Text testID={testID} accessibilityLiveRegion="polite" style={estilos.erro}>
      {texto}
    </Text>
  );
}

const estilos = StyleSheet.create({
  area: { flex: 1, backgroundColor: cores.fundo },
  conteudo: { padding: espaco.m, gap: espaco.m, flexGrow: 1 },
  titulo: { fontSize: 26, fontWeight: '700', color: cores.texto },
  corpo: { gap: espaco.m },
  erro: { color: cores.erro, fontSize: 14 },
});
