import fs from 'fs';
import path from 'path';

/**
 * Teste de arquitetura (Clean Architecture): prova automaticamente a regra de dependência.
 * - core/ só importa caminhos relativos dentro de core/, sem SDK nem framework;
 * - src/app (runtime) não usa os providers fake.
 */
const RAIZ_SRC = path.resolve(__dirname, '../..');
const PROIBIDOS = [
  /^expo$/,
  /^expo-/,
  /^react$/,
  /^react-native/,
  /^drizzle-orm/,
  /^better-sqlite3$/,
  /^@supabase\//,
  /^uuid$/,
];

function arquivos(pasta: string, extensoes: RegExp): string[] {
  if (!fs.existsSync(pasta)) return [];
  return fs.readdirSync(pasta, { withFileTypes: true }).flatMap((item) => {
    const caminho = path.join(pasta, item.name);
    if (item.isDirectory()) return item.name === '__tests__' ? [] : arquivos(caminho, extensoes);
    return extensoes.test(item.name) ? [caminho] : [];
  });
}

function importsDe(arquivo: string): string[] {
  const codigo = fs.readFileSync(arquivo, 'utf8');
  const padroes = [
    /\bfrom\s+['"]([^'"]+)['"]/g,
    /\bimport\s+['"]([^'"]+)['"]/g,
    /\bimport\(\s*['"]([^'"]+)['"]\s*\)/g,
    /\brequire\(\s*['"]([^'"]+)['"]\s*\)/g,
  ];
  return padroes.flatMap((padrao) => [...codigo.matchAll(padrao)].map((m) => m[1]));
}

const relativo = (arquivo: string) => path.relative(RAIZ_SRC, arquivo);

describe('arquitetura', () => {
  const arquivosDoCore = arquivos(path.join(RAIZ_SRC, 'core'), /\.tsx?$/);

  it('encontra os arquivos do núcleo', () => {
    expect(arquivosDoCore.length).toBeGreaterThan(0);
  });

  it('core/ só importa caminhos relativos, sem SDK nem framework', () => {
    const violacoes = arquivosDoCore.flatMap((arquivo) =>
      importsDe(arquivo)
        .filter((alvo) => !alvo.startsWith('.') || PROIBIDOS.some((p) => p.test(alvo)))
        .map((alvo) => `${relativo(arquivo)} → ${alvo}`),
    );
    expect(violacoes).toEqual([]);
  });

  it('core/ não sai da própria pasta por import relativo', () => {
    const raizCore = path.join(RAIZ_SRC, 'core');
    const violacoes = arquivosDoCore.flatMap((arquivo) =>
      importsDe(arquivo)
        .filter((alvo) => alvo.startsWith('.'))
        .filter((alvo) => !path.resolve(path.dirname(arquivo), alvo).startsWith(raizCore))
        .map((alvo) => `${relativo(arquivo)} → ${alvo}`),
    );
    expect(violacoes).toEqual([]);
  });

  it('domain/ não depende de application/', () => {
    const raizApp = path.join(RAIZ_SRC, 'core/application');
    const violacoes = arquivos(path.join(RAIZ_SRC, 'core/domain'), /\.tsx?$/).flatMap((arquivo) =>
      importsDe(arquivo)
        .filter((alvo) => alvo.startsWith('.'))
        .filter((alvo) => path.resolve(path.dirname(arquivo), alvo).startsWith(raizApp))
        .map((alvo) => `${relativo(arquivo)} → ${alvo}`),
    );
    expect(violacoes).toEqual([]);
  });

  it('o runtime (src/app) não usa makeFakeProviders', () => {
    const violacoes = arquivos(path.join(RAIZ_SRC, 'app'), /\.tsx?$/)
      .filter((arquivo) => fs.readFileSync(arquivo, 'utf8').includes('makeFakeProviders'))
      .map(relativo);
    expect(violacoes).toEqual([]);
  });

  it('telas e componentes não acessam infraestrutura direto (só via factories)', () => {
    const pastas = [path.join(RAIZ_SRC, 'app'), path.join(RAIZ_SRC, 'presentation')];
    const violacoes = pastas
      .flatMap((pasta) => arquivos(pasta, /\.tsx?$/))
      .flatMap((arquivo) =>
        importsDe(arquivo)
          .filter((alvo) => /infrastructure\//.test(alvo) || /^expo-sqlite/.test(alvo) || /^@supabase\//.test(alvo))
          .map((alvo) => `${relativo(arquivo)} → ${alvo}`),
      );
    expect(violacoes).toEqual([]);
  });
});
