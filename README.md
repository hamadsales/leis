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

## Salvar o progresso no GitHub

Em **Perfil → Ajustes → Salvar no GitHub**, crie um token do GitHub (o botão já abre a página com a permissão `gist` marcada) e cole no app. Faça isso uma vez em cada aparelho, com a mesma conta. No iPhone, faça dentro do app instalado: ele não divide os dados com o Safari.

- O progresso fica em um gist secreto da sua conta, no arquivo `trilha-12153.json`. Secreto não é privado: quem tiver o endereço consegue ler.
- O token fica gravado só no navegador, nunca no gist nem na cópia baixada. Qualquer outro site publicado no mesmo endereço `usuario.github.io` consegue ler esses dados do navegador, então publique ali só o que for de confiança.
- O app grava segundos depois de cada resposta (no máximo uma gravação a cada 10 segundos, por causa do limite do GitHub), ao abrir, ao sair e a cada 2 minutos. A tela mostra se já está salvo. Sem internet, guarda tudo no aparelho e envia depois.
- Limpou o navegador ou trocou de aparelho? Conecte de novo com a mesma conta e o progresso volta.
- O que foi feito nos dois aparelhos se soma. Corações e fases pela metade seguem a mudança mais recente. Zerar o progresso vale para todos.
- Quando o token vence, o app avisa na aba Perfil. Basta criar outro e colar.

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
| Sincronização | `src/estado/sincronizacao.ts`, `src/estado/gist.ts`; junção em `src/dominio/mesclar.ts` |
| Telas e componentes | `src/paginas/`, `src/componentes/`, `src/estilos/` |

Rode `npm test` depois de mexer no conteúdo: ele acusa questão repetida ou faltando, lacuna diferente da lei e resposta exposta.
Para atualizar o registro de correções: `node scripts/gerar-registro.ts`.

## Limites

- Não há servidor próprio. O progresso só vai para o GitHub depois que a pessoa conecta a conta; antes disso, fica só no navegador. Cada aparelho sincroniza um perfil.
- A foto, os sons e as animações são de cada aparelho.
- O ranking compara só os perfis do mesmo aparelho. Um servidor entraria pela interface `FonteRanking`, em `src/estado/ranking.ts`.
- As fontes e correções jurídicas estão em [docs/REGISTRO_JURIDICO.md](docs/REGISTRO_JURIDICO.md).
