# Trilha dos Juizados

Aplicativo de estudos gamificado, com duas trilhas:

| Trilha | Módulos | Fases | Lacunas | Questões |
|---|---|---|---|---|
| Lei nº 12.153/2009, Juizados Especiais da Fazenda Pública | 8 | 33 | 145 | 68 |
| Lei nº 9.099/1995, Juizados Especiais Cíveis e Criminais (arts. 3º a 19, 60 a 83, 88 e 89) | 11 | 62 | 179 | 70 |

O progresso de cada trilha é separado. XP, corações, dias seguidos e revisão valem para as duas.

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

- **Android (APK):** abra o endereço publicado, menu ☰, "Aplicativo para Android", "Baixar o APK". O projeto dele e o passo a passo para gerar outro estão em [android/](android/README.md).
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
| Lista de trilhas | `src/data/trilhas.ts` |
| Conteúdo da Lei nº 12.153/2009 | `src/data/`: `modulos.ts`, `fases.ts`, `lei.json`, `lacunas/`, `questoes.json`, `gabarito.json`, `comentarios.ts`, `mensagens.ts` |
| Conteúdo da Lei nº 9.099/1995 | `src/data/lei9099/`, com os mesmos arquivos |
| Lacunas | `[[resposta]]` marca a palavra oculta |
| Regras do jogo, sem interface | `src/dominio/` |
| Gravação no aparelho | `src/estado/` |
| Sincronização | `src/estado/sincronizacao.ts`, `src/estado/gist.ts`; junção em `src/dominio/mesclar.ts` |
| Telas e componentes | `src/paginas/`, `src/componentes/`, `src/estilos/` |

Rode `npm test` depois de mexer no conteúdo: ele acusa questão repetida ou faltando, lacuna diferente da lei e resposta exposta.
Para atualizar os registros: `node scripts/gerar-registro.ts` e `npx vite-node scripts/gerar-registro-9099.ts`.

### Criar outra trilha

1. `python3 scripts/extrair-questoes.py <caderno.pdf> <pasta>` gera `questoes.json` e `gabarito.json`.
2. `python3 scripts/extrair-lei-planalto.py <planalto.htm> <camara.htm> 3-19,60-83,88-89 <lei.json>` gera o texto da lei e compara as duas fontes.
3. Escreva módulos, fases, lacunas, dicas e explicações em uma pasta nova, como `src/data/lei9099/`, com ids na próxima faixa (201 em diante) e prefixo próprio.
4. Some a trilha em `src/data/trilhas.ts`, os totais em `src/data/validacao.ts` e as conquistas em `src/dominio/conquistas.ts`.

### Telas pequenas

O app é medido de 280 a 412 px de largura. O tamanho do texto (botão AA nos exercícios ou Ajustes) multiplica o `rem`, então use `rem` no texto de leitura. Com "Site para computador" ligado no Chrome do celular, `src/moldura.ts` devolve ao app a largura real do aparelho.

### O nome antigo

Até 25/12/2026 o repositório se chamava `trilha-12153`. O nome continua, de propósito, nas chaves do navegador e no arquivo do gist: trocar faria o app perder o progresso já salvo. O repositório `hamadsales.github.io` guarda uma página que leva do endereço antigo para o novo.

### Ids

Os ids ficam gravados no progresso de quem estuda. Não mude nem reaproveite os que já foram publicados. A ordem da trilha é a da lista em `fases.ts`, não a dos ids. Se uma divisão já publicada mudar, anote as fases antigas em `antigas`, para `src/dominio/atualizar.ts` reconhecer o que foi concluído.

## Limites

- Não há servidor próprio. O progresso só vai para o GitHub depois que a pessoa conecta a conta; antes disso, fica só no navegador. Cada aparelho sincroniza um perfil.
- A foto, os sons e as animações são de cada aparelho.
- O ranking compara só os perfis do mesmo aparelho. Um servidor entraria pela interface `FonteRanking`, em `src/estado/ranking.ts`.
- As fontes e correções jurídicas estão em [docs/REGISTRO_JURIDICO.md](docs/REGISTRO_JURIDICO.md) e [docs/REGISTRO_JURIDICO_9099.md](docs/REGISTRO_JURIDICO_9099.md).
