import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

import { alvoMinimo, cores, espaco, raio } from '@/constants/theme';

interface BotaoProps {
  titulo: string;
  onPress(): void;
  testID?: string;
  variante?: 'primario' | 'secundario' | 'perigo';
  carregando?: boolean;
  desabilitado?: boolean;
}

export function Botao({ titulo, onPress, testID, variante = 'primario', carregando, desabilitado }: BotaoProps) {
  const inativo = desabilitado || carregando;
  const primario = variante === 'primario';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={titulo}
      accessibilityState={{ disabled: !!inativo, busy: !!carregando }}
      testID={testID}
      disabled={inativo}
      onPress={onPress}
      style={({ pressed }) => [
        estilos.base,
        primario ? estilos.primario : estilos.secundario,
        variante === 'perigo' && estilos.perigo,
        (pressed || inativo) && estilos.apagado,
      ]}>
      {carregando ? (
        <ActivityIndicator color={primario ? cores.textoSobrePrimaria : cores.primaria} />
      ) : (
        <Text
          style={[
            estilos.texto,
            { color: primario ? cores.textoSobrePrimaria : variante === 'perigo' ? cores.erro : cores.primaria },
          ]}>
          {titulo}
        </Text>
      )}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  base: {
    minHeight: alvoMinimo,
    borderRadius: raio,
    paddingHorizontal: espaco.m,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primario: { backgroundColor: cores.primaria },
  secundario: { backgroundColor: cores.superficie, borderWidth: 1, borderColor: cores.borda },
  perigo: { borderColor: cores.erro },
  apagado: { opacity: 0.6 },
  texto: { fontSize: 16, fontWeight: '600' },
});
