---
description: P3 — domínio com TDD (entities, value objects, enums, erros)
---
Objetivo: implementar `src/core/domain` para: $ARGUMENTS

Processo (TDD): para cada classe, primeiro o teste em `src/core/domain/__tests__/` cobrindo criação
válida, cada validação inválida, cada transição de estado permitida e proibida, e `reidratar`.
Rode `npx jest src/core/domain` e mostre falhando; depois implemente o mínimo; rode de novo.

Modelo de estilo: `../ref-ate/src/core/domain/entities/Cliente.ts` (construtor privado, `criar`,
`reidratar`, getters, métodos que protegem invariantes, `deletedAt`, `marcarRemovido`) e
`src/core/domain/value-objects/Email.ts` deste projeto. Erros estendem `DomainError`.

Restrições: zero dependências externas; ids recebidos prontos (vêm do IIdGenerator no use case).

Revise: cada regra de negócio tem um teste que falharia sem ela? Rode `npm run verificar`.
