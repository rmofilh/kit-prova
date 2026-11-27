---
description: P6 — persistência SQLite trocando só a factory
---
Objetivo: dados sobrevivem a fechar e reabrir o app. Entidades: $ARGUMENTS

Tarefas:
- Nova migration no fim de `src/infrastructure/database/sqlite/migrations.ts` (id TEXT PK, usuario_id,
  campos, status_sync, criado_em, deleted_at; CHECK nos enums).
- `SQLite<X>Repository` em `src/infrastructure/database/sqlite/` implementando a MESMA interface, com
  expo-sqlite (API async: `runAsync`, `getAllAsync`, `getFirstAsync`); mapear linha ↔ entidade com
  `reidratar`; leituras com `deleted_at IS NULL`.
- Escrita + registro na `fila_sync` na mesma transação (`db.withExclusiveTransactionAsync`), se o
  enunciado pedir offline-first/sincronização.
- Em `makeAppProviders`: `const db = abrirBanco();` e trocar InMemory por SQLite. Core e telas não mudam.

Restrições: não use Drizzle (sem tempo para migrations geradas). Testes de use case continuam com fakes.

Revise: rode `npm run verificar`, recarregue o app no celular e confirme que os dados permanecem.
