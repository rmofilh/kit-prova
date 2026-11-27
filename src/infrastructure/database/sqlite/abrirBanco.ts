import * as SQLite from 'expo-sqlite';

import { MIGRATIONS } from './migrations';

export type BancoLocal = SQLite.SQLiteDatabase;

/** Aplica as migrations pendentes, cada uma numa transação com o novo user_version. */
export function migrar(db: BancoLocal, migrations: string[] = MIGRATIONS): void {
  const versaoAtual = db.getFirstSync<{ user_version: number }>('PRAGMA user_version')?.user_version ?? 0;
  migrations.slice(versaoAtual).forEach((sql, indice) => {
    db.withTransactionSync(() => {
      db.execSync(sql);
      db.execSync(`PRAGMA user_version = ${versaoAtual + indice + 1}`);
    });
  });
}

/**
 * Abre o banco do app (expo-sqlite puro, roda no Expo Go) e aplica as migrations.
 * Use só a partir de main/factories (composition root). Transações com escrita assíncrona:
 * db.withExclusiveTransactionAsync(async (tx) => { await tx.runAsync(...); ... }).
 */
export function abrirBanco(nome = 'app.db'): BancoLocal {
  const db = SQLite.openDatabaseSync(nome);
  db.execSync('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');
  migrar(db);
  return db;
}
