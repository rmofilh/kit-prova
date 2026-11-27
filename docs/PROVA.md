# Roteiro da prova (2 h, opencode)

Regra de ouro: **corte pequeno e completo, sempre verde.** Um commit a cada etapa com `npm run verificar`
passando. Às **1:45 não começa nada novo**: só revisão, README e push.

## 0. Início (0:00–0:08)

```sh
# 1) No GitHub: kit-prova → "Use this template" → novo repositório com o nome do app da prova
git clone https://github.com/<seu-usuario>/<app-da-prova>.git
git clone https://github.com/rmofilh/ate.git ref-ate        # referência, na mesma pasta-mãe
cd <app-da-prova>
npm install
npx expo start            # escaneie o QR no Expo Go (SDK 58)
# celular não conecta? npx expo start --tunnel   ·   plano C: npx expo start --web
opencode                  # em outro terminal, na pasta do app
```

- [ ] App abre no celular (tela "Entrar"; conta demo `demo@prova.com` / `123456`).
- [ ] Trocar `name`/`slug` em `app.json` e `name` em `package.json` pelo nome do app.
- [ ] `npm run verificar` verde (19 testes).

## Etapas e comandos do opencode

| Horário | Comando | O que passar como argumento | Pronto quando |
| --- | --- | --- | --- |
| 0:08–0:18 | `/p1-requisitos` | o enunciado + critérios colados | você aprovou a matriz e o escopo |
| (opcional, ≤10 min) | `/p2-doc` | seções pedidas | `docs/projeto.md` existe |
| 0:18–0:40 | `/p3-dominio` | entidades, VOs, regras (do P1) | testes de domínio verdes |
| 0:40–0:58 | `/p4-casos-de-uso` | casos de uso (do P1) | testes de use case verdes |
| 0:58–1:28 | `/p5-telas` | telas e rotas (do P1) | fluxo completo no celular |
| 1:28–1:45 | `/p6-sqlite` **ou** `/p7-camera` / `/p7-localizacao` | o que o enunciado valoriza mais | funciona no celular |
| 1:45–2:00 | `/p9-revisao` | critérios | tudo verde, README, push |

Se o P5 passar de 1:35: pule o P6/P7, fique com memória e explique no README que trocar a persistência
muda só `src/main/factories/makeAppProviders.ts`.

Agente em loop: `/destravar`. Persistiu? `git reset --hard` para o último commit verde.

## Commits sugeridos

```sh
git add -A && git commit -m "feat(dominio): ..." && git push
```

## Demonstração (o que mostrar ao professor)

1. Árvore `src/` com as camadas e o teste de arquitetura passando.
2. `npm test` verde (domínio → casos de uso → telas/rotas).
3. No celular: login → fluxo principal → recurso nativo/persistência → logout volta ao login.
