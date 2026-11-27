/**
 * Migrations do SQLite local, em ordem. Cada item roda uma única vez (controle por PRAGMA user_version).
 * NUNCA edite uma migration já aplicada no aparelho: acrescente uma nova no fim.
 *
 * Convenções offline-first (aula offline-first-expo):
 * - id TEXT PRIMARY KEY (UUID gerado no app)
 * - deleted_at INTEGER NULL (soft delete; toda leitura filtra deleted_at IS NULL)
 * - status_sync TEXT NOT NULL DEFAULT 'PENDENTE'
 * - fila_sync gravada na mesma transação da escrita
 */
export const MIGRATIONS: string[] = [
  // v1 — fila de sincronização (outbox)
  `CREATE TABLE IF NOT EXISTS fila_sync (
    id TEXT PRIMARY KEY NOT NULL,
    tipo_operacao TEXT NOT NULL CHECK (tipo_operacao IN ('CRIAR', 'ATUALIZAR', 'DELETAR')),
    entidade TEXT NOT NULL,
    entidade_id TEXT NOT NULL,
    payload TEXT NOT NULL,
    criado_em INTEGER NOT NULL
  );`,
  // v2 — tabelas do app, ex.:
  // `CREATE TABLE IF NOT EXISTS itens (
  //   id TEXT PRIMARY KEY NOT NULL,
  //   usuario_id TEXT NOT NULL,
  //   nome TEXT NOT NULL,
  //   status_sync TEXT NOT NULL DEFAULT 'PENDENTE',
  //   criado_em INTEGER NOT NULL,
  //   deleted_at INTEGER
  // );`,
];
