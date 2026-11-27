import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';

import { cores } from '@/constants/theme';
import { makeAppProviders } from '@/main/factories/makeAppProviders';
import { AuthProvider, useAuth } from '@/presentation/contexts/AuthContext';
import { ServicesProvider } from '@/presentation/contexts/ServicesContext';

function RootNavigator() {
  const { session } = useAuth();
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: cores.superficie },
          headerTintColor: cores.texto,
          contentStyle: { backgroundColor: cores.fundo },
        }}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        {/* Rotas públicas: só sem sessão */}
        <Stack.Protected guard={!session}>
          <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        </Stack.Protected>
        {/* Rotas protegidas: abas + telas empilhadas (formulários, detalhes [id]) */}
        <Stack.Protected guard={!!session}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          {/* ex.: <Stack.Screen name="item/novo" options={{ title: 'Novo item' }} /> */}
          {/* ex.: <Stack.Screen name="item/[id]" options={{ title: 'Detalhes' }} /> */}
        </Stack.Protected>
      </Stack>
    </>
  );
}

export default function RootLayout() {
  // Composition root criado uma única vez.
  const [providers] = useState(makeAppProviders);
  return (
    <ServicesProvider providers={providers}>
      <AuthProvider>
        <RootNavigator />
      </AuthProvider>
    </ServicesProvider>
  );
}
