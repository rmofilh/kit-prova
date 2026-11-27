/** Gera IDs UUID v4 no aparelho (offline-first: o id nasce antes de qualquer servidor). */
export interface IIdGenerator {
  gerar(): string;
}
