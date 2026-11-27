import { Tabs } from 'expo-router';
import { Text } from 'react-native';

import { cores } from '@/constants/theme';

/** Bottom Tabs da área logada. Acrescente uma <Tabs.Screen> por aba do app. */
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: cores.primaria,
        tabBarInactiveTintColor: cores.textoSecundario,
        headerStyle: { backgroundColor: cores.superficie },
        headerTintColor: cores.texto,
      }}>
      <Tabs.Screen
        name="inicio"
        options={{ title: 'Início', tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 18 }}>⌂</Text> }}
      />
      <Tabs.Screen
        name="conta"
        options={{ title: 'Conta', tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 18 }}>☺</Text> }}
      />
    </Tabs>
  );
}
