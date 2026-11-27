import { StyleSheet, Text, TextInput, type TextInputProps, View } from 'react-native';

import { alvoMinimo, cores, espaco, raio } from '@/constants/theme';

interface CampoTextoProps extends TextInputProps {
  rotulo: string;
  erro?: string | null;
}

/** Campo com rótulo visível (público com letramento digital básico) e erro opcional. */
export function CampoTexto({ rotulo, erro, style, ...props }: CampoTextoProps) {
  return (
    <View style={estilos.campo}>
      <Text style={estilos.rotulo}>{rotulo}</Text>
      <TextInput
        accessibilityLabel={rotulo}
        placeholderTextColor={cores.textoSecundario}
        style={[estilos.input, erro ? estilos.inputErro : null, style]}
        {...props}
      />
      {erro ? <Text style={estilos.erro}>{erro}</Text> : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  campo: { gap: espaco.xs },
  rotulo: { fontSize: 14, fontWeight: '600', color: cores.texto },
  input: {
    minHeight: alvoMinimo,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: raio,
    paddingHorizontal: espaco.m,
    backgroundColor: cores.superficie,
    color: cores.texto,
    fontSize: 16,
  },
  inputErro: { borderColor: cores.erro },
  erro: { color: cores.erro, fontSize: 13 },
});
