This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md

---

# Regras da prova (DADM — Prof. Lázaro)

App acadêmico avaliado pela **arquitetura** (Clean Architecture + DDD), pelos **testes** (TDD com Jest +
jest-expo + React Native Testing Library) e pelo **app rodando no Expo Go** (SDK 58). Tempo total: 2 h.
Prefira um corte pequeno e completo a muitas telas sem testes.

## Referência (few-shot)
`../ref-ate` é o projeto aprovado na disciplina (clone de https://github.com/rmofilh/ate). Imite a
estrutura e o estilo dele; NÃO copie o domínio. Arquivos-modelo:
- entidade: `../ref-ate/src/core/domain/entities/Cliente.ts` · value object: `value-objects/Coordenada.ts`
- use case: `../ref-ate/src/core/application/usecases/CadastrarClienteUseCase.ts`
- repositório: `../ref-ate/src/core/application/repositories/IClienteRepository.ts`,
  `../ref-ate/src/infrastructure/database/memory/InMemoryClienteRepository.ts`
- tela de formulário: `../ref-ate/src/app/cliente/novo.tsx` · rota dinâmica: `../ref-ate/src/app/cliente/[id].tsx`
- gateways nativos: `../ref-ate/src/infrastructure/device/` (câmera, localização) e mocks em `src/test-support/mocks/`

## O que já existe neste projeto (não refaça)
- Criado com `create-expo-app` (template default) + `reset-project`. Rotas em `src/app`.
- Camadas: `src/core/domain` → `src/core/application` → `src/infrastructure` → `src/main/factories`
  → `src/presentation` → `src/app`.
- Login com conta demo (`demo@prova.com` / `123456`), sessão no expo-secure-store, `Stack.Protected`,
  abas `(tabs)/inicio` e `(tabs)/conta`. Casos de uso `Login`, `Logout`, `RestaurarSessao`; VO `Email`.
- `ProviderBag` + `makeAppProviders` (runtime) + `makeFakeProviders` (testes); `ServicesContext`
  (`useServices()`) e `AuthContext` (`useAuth()`).
- Componentes: `Tela`, `MensagemErro`, `Botao`, `CampoTexto`; tokens em `src/constants/theme.ts`.
- SQLite pronto para usar: `infrastructure/database/sqlite/abrirBanco.ts` (expo-sqlite puro, migrations
  por `PRAGMA user_version` em `migrations.ts`, já com `fila_sync`).
- `IIdGenerator` (`CryptoIdGenerator` no app, `SequentialIdGenerator` nos testes).
- Teste de arquitetura em `src/core/__tests__/Arquitetura.test.ts`.

## Regras inegociáveis
1. `src/core/` não importa expo*, react*, react-native*, drizzle*, @supabase/*, uuid; só imports
   relativos dentro de core. `domain/` não importa `application/`.
2. TDD: escreva o teste, rode e veja falhar, implemente o mínimo, refatore. Nunca avance com teste vermelho.
3. Entidade: construtor privado, `static criar()` que valida e gera estado inicial, `static reidratar()`
   para dados lidos do banco, getters, métodos que protegem as invariantes, erro próprio em
   `domain/errors` (estenda `DomainError`). Value object imutável com `criar()` validando.
4. Use case: classe com interfaces no construtor e `execute(input)`; regra de negócio fica na entidade.
5. Repositório: interface `I<X>Repository` em `application/repositories`; `InMemory<X>Repository` em
   `infrastructure/database/memory`; `SQLite<X>Repository` em `infrastructure/database/sqlite`.
   Remoção = soft delete (`deletedAt`); leituras ignoram removidos.
6. A UI nunca acessa banco nem SDK: tela → `useServices()`/contexto → use case → interface.
   Instâncias concretas só em `src/main/factories`. Caso de uso novo: `ProviderBag` + as duas factories.
7. IDs UUID v4 gerados no app via `IIdGenerator`.
8. Pacotes: `npx expo install <pacote>`. Se a rede bloquear a API do Expo, use a versão de
   `node_modules/expo/bundledNativeModules.json` com `npm install <pacote>@<versão>`.
9. Recursos nativos atrás de gateway (`ICameraGateway`, `ILocationGateway`) com fake para testes.
   Permissão pedida só no momento do uso; tratar negada e "não pode pedir de novo" (`Linking.openSettings`).
   Mapa: `react-native-maps` (vem no Expo Go). Não use MapLibre (exige development build).
10. UI em português, rótulos visíveis, `accessibilityLabel` e `testID` nos controles; evite toque duplo
    em botões de salvar (ref `enviando`).
11. Testes de tela: `render` do RNTL com contexto/fakes; testes de rota: `renderRouter` de
    `expo-router/testing-library` (modelo: `src/presentation/__tests__/Rotas.test.tsx`).

## Verificação (antes de dizer "pronto")
`npm test` · `npm run typecheck` · `npm run lint` — ou tudo junto: `npm run verificar`.

## Forma de trabalhar
Uma etapa por vez. Ao fim de cada etapa: arquivos criados/alterados, testes adicionados, resultado da
verificação e a mensagem de commit sugerida (Conventional Commits em português). Pare e espere.
