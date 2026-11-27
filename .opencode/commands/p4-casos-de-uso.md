---
description: P4 — casos de uso + interfaces + fakes em memória, com TDD
---
Objetivo: camada de aplicação para: $ARGUMENTS

Tarefas:
- `src/core/application/repositories/I<X>Repository.ts` (save, findById, listarPorUsuario… só o necessário).
- Gateways novos, se houver recurso nativo (`ICameraGateway`, `ILocationGateway`) em `application/gateways`.
- Casos de uso em `application/usecases` (classe, interfaces no construtor, `execute(input)`), usando
  `IIdGenerator` para novos ids e `usuarioId` da sessão quando fizer sentido.
- Fakes: `src/infrastructure/database/memory/InMemory<X>Repository.ts` e `Fake<X>Gateway` em
  `src/infrastructure/device/`.
- Testes em `src/core/application/__tests__/` com os fakes: caminho feliz, validação, não encontrado,
  regra de negócio, item removido não aparece, permissão negada (se gateway).
- Registre os casos de uso no `ProviderBag` e nas DUAS factories (`makeFakeProviders` com InMemory;
  `makeAppProviders` também com InMemory por enquanto).

Modelo: `../ref-ate/src/core/application/usecases/` e `__tests__/ClienteUseCases.test.ts`.

Revise: alguma regra de negócio ficou no use case em vez da entidade? Mova. Rode `npm run verificar`.
