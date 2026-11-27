---
description: P5 — telas Expo Router ligadas aos casos de uso + testes RNTL
---
Objetivo: telas navegáveis no Expo Go para: $ARGUMENTS

Tarefas:
- Substituir o placeholder `(tabs)/inicio.tsx` pela lista da entidade principal (ou criar nova aba em
  `(tabs)/_layout.tsx`), com estado vazio e botão para criar.
- Formulário em stack: `src/app/<entidade>/novo.tsx`; detalhe/edição por rota dinâmica
  `src/app/<entidade>/[id].tsx` com `useLocalSearchParams`. Registrar as telas dentro do
  `Stack.Protected guard={!!session}` em `src/app/_layout.tsx`.
- Dados: um `DataContext` simples em `src/presentation/contexts/` (lista + `recarregar()`), ou carregar
  na tela com `useFocusEffect`. Sempre via `useServices().useCases`, nunca repositório direto.
- Usar `Tela`, `CampoTexto`, `Botao`, `MensagemErro`. Confirmação (`Alert.alert`) antes de remover.
- Testes RNTL em `src/presentation/__tests__/`: validação do formulário, item criado aparece na lista,
  remoção com confirmação. Rotas novas no `Rotas.test.tsx`.

Modelo: `../ref-ate/src/app/cliente/novo.tsx`, `../ref-ate/src/app/cliente/[id].tsx`.

Revise: alguma tela importa de `infrastructure/`? (o teste de arquitetura reprova). Rode `npm run verificar`
e teste no celular.
