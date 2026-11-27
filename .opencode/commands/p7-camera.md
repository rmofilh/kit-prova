---
description: P7a — câmera/foto atrás de ICameraGateway
---
Objetivo: capturar foto para: $ARGUMENTS

Tarefas:
- `npm install expo-image-picker@~58.0.10` (ou `npx expo install expo-image-picker`); plugin no app.json
  com textos de permissão em português.
- `ICameraGateway { tirarFoto(): Promise<string | null> }` em `application/gateways`;
  `ExpoCameraGateway` em `infrastructure/device/camera/` com `requestCameraPermissionsAsync` no momento
  do uso + `launchCameraAsync({ quality: 0.7 })`; cancelado → null; negada → erro com instrução
  (e `Linking.openSettings` se `canAskAgain` for false). `FakeCameraGateway` para testes.
- Use case recebe o gateway pela interface; entidade guarda só a URI/caminho.
- Exibir miniatura com `expo-image`.
- Teste do gateway com `jest.mock('expo-image-picker')` (concedida, negada, cancelada).

Se pedirem câmera embutida/QR: `expo-camera` (`CameraView` + `useCameraPermissions`), modelo em
`../ref-ate/src/presentation/components/camera/CameraModal.tsx`.
