# kit-prova

Ponto de partida para a prova de Desenvolvimento de Aplicações para Dispositivos Móveis (CEFET-MG):
projeto Expo criado com o padrão oficial (`create-expo-app` template default + `reset-project`) e
preparado para Clean Architecture, DDD e TDD, com os comandos do opencode para cada etapa.

**Roteiro do dia:** [docs/PROVA.md](docs/PROVA.md) · **Regras para os agentes:** [AGENTS.md](AGENTS.md)

## O que já vem pronto

- Expo SDK 58, React Native 0.88, Expo Router, TypeScript (rotas em `src/app`).
- Jest + jest-expo + React Native Testing Library, com dublê do expo-secure-store e do expo-crypto.
- Teste de arquitetura: `core/` não importa SDK/framework; telas não acessam `infrastructure/`.
- Login com conta demo (`demo@prova.com` / `123456`), sessão no expo-secure-store, rotas protegidas
  com `Stack.Protected`, abas Início e Conta, logout.
- Composition root (`src/main/factories`) com injeção de dependência e Context API
  (`ServicesContext`, `AuthContext`).
- SQLite (expo-sqlite) com migrations por `PRAGMA user_version` e tabela `fila_sync`, pronto para ligar.
- Comandos do opencode em `.opencode/commands/` (`/p1-requisitos` … `/p9-revisao`, `/destravar`).

## Como rodar

```sh
npm install
npx expo start      # Expo Go no celular
```

## Verificação

```sh
npm test            # Jest
npm run typecheck   # tsc --noEmit
npm run lint        # expo lint
npm run verificar   # os três
```

## Estrutura

```text
src/
├── app/                    # rotas Expo Router (só telas e layouts)
│   ├── _layout.tsx         # providers + Stack.Protected
│   ├── index.tsx           # redireciona conforme a sessão
│   ├── (auth)/login.tsx
│   └── (tabs)/             # inicio.tsx, conta.tsx
├── core/
│   ├── domain/             # entities, value-objects (Email), enums, errors
│   └── application/        # usecases, repositories (interfaces), gateways (interfaces), errors
├── infrastructure/         # auth (fake, SecureStore), device (ids), database (memory, sqlite)
├── main/factories/         # ProviderBag, makeAppProviders (runtime), makeFakeProviders (testes)
├── presentation/           # components, contexts, __tests__
├── constants/theme.ts
└── test-support/           # mocks dos módulos nativos
```
