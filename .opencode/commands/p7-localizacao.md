---
description: P7b — localização/mapa atrás de ILocationGateway
---
Objetivo: localização para: $ARGUMENTS

Tarefas:
- `npm install expo-location@~58.0.23` (e `react-native-maps@1.29.11` se houver mapa); plugin do
  expo-location no app.json com texto em português.
- Value object `Coordenada` (latitude −90..90, longitude −180..180) em `domain/value-objects`, com teste.
- `ILocationGateway { posicaoAtual(): Promise<Coordenada> }`; `ExpoLocationGateway` em
  `infrastructure/device/location/`: `requestForegroundPermissionsAsync` no momento do uso,
  `getCurrentPositionAsync({ accuracy: Balanced })` com limite de 10 s, erros traduzidos.
  `FakeLocationGateway` para testes.
- Mapa: `MapView` + `Marker` (react-native-maps, roda no Expo Go); toque no mapa → `nativeEvent.coordinate`.
- Teste do gateway com `jest.mock('expo-location')` (concedida, negada, timeout).

Modelo: `../ref-ate/src/infrastructure/device/location/ExpoLocationGateway.ts`,
`../ref-ate/src/core/domain/value-objects/Coordenada.ts`.
