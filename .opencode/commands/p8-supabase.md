---
description: P8 — Supabase (só se pedido): login real e RLS
---
Objetivo: $ARGUMENTS

Tarefas mínimas:
- `npm install @supabase/supabase-js`; `.env` com `EXPO_PUBLIC_SUPABASE_URL` e
  `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (só a publishable; `.env` já está no .gitignore).
- `src/infrastructure/supabase/cliente.ts`: `createClient` com `persistSession`, `autoRefreshToken`,
  `detectSessionInUrl: false`; `AppState` → `startAutoRefresh`/`stopAutoRefresh`.
- `SupabaseAuthGateway implements IAuthGateway` (signInWithPassword/signOut); trocar só em `makeAppProviders`.
- SQL em `supabase/migrations/0001.sql`: tabelas com `usuario_id uuid not null default auth.uid()`,
  RLS ligada, policies select/insert/update `to authenticated` com `((select auth.uid()) = usuario_id)`.

Modelo: `../ref-ate/supabase/` e `../ref-ate/src/infrastructure/supabase/`.
