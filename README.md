# Trilha Lei nº 12.153/2009

Aplicativo de estudos gamificado sobre os Juizados Especiais da Fazenda Pública: 8 módulos, 33 fases, 145 exercícios de lacunas e 68 questões.

## Rodar

Precisa do Node 22 ou mais recente.

```bash
npm install
```

```bash
npm run dev
```

Outros comandos: `npm test` (conteúdo e regras), `npm run build` (gera `dist/`), `npm run preview` (serve `dist/`, com uso offline).

## Publicar no GitHub Pages

O arquivo `.github/workflows/publicar.yml` testa, compila e publica o app a cada envio para a branch `main`. Só é preciso ligar uma vez: no repositório, **Settings → Pages → Source → GitHub Actions**.

Se um teste falhar, a versão que está no ar continua valendo.

## Instalar no celular

- **Android (Chrome):** abra o endereço publicado, menu ⋮, "Instalar app".
- **iPhone (Safari):** abra o endereço publicado, Compartilhar, "Adicionar à Tela de Início".

Depois da primeira abertura, o app funciona sem internet. Versões novas chegam ao abrir com internet.

## Onde mexer

| O quê | Onde |
|---|---|
| Corações, XP, percentual mínimo, intervalos de revisão | `src/dominio/config.ts` |
| Módulos e fases | `src/data/modulos.ts`, `src/data/fases.ts` |
| Texto da lei | `src/data/lei.json` |
| Lacunas (`[[resposta]]` marca a palavra oculta) | `src/data/lacunas/` |
| Questões, gabarito e explicações | `src/data/questoes.json`, `gabarito.json`, `comentarios.ts` |
| Regras do jogo, sem interface | `src/dominio/` |
| Gravação no aparelho | `src/estado/` |
| Telas e componentes | `src/paginas/`, `src/componentes/`, `src/estilos/` |

Rode `npm test` depois de mexer no conteúdo: ele acusa questão repetida ou faltando, lacuna diferente da lei e resposta exposta.
Para atualizar o registro de correções: `node scripts/gerar-registro.ts`.

## Limites

- Não há servidor. O progresso fica no navegador de cada aparelho, sem sincronização. Em Ajustes dá para baixar uma cópia e importar em outro aparelho.
- O ranking compara só os perfis do mesmo aparelho. Um servidor entraria pela interface `FonteRanking`, em `src/estado/ranking.ts`.
- As fontes e correções jurídicas estão em [docs/REGISTRO_JURIDICO.md](docs/REGISTRO_JURIDICO.md).
