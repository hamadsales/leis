// Gera docs/REGISTRO_JURIDICO.md a partir dos dados do app: node scripts/gerar-registro.ts
import { writeFileSync } from 'node:fs'
import { COMENTARIOS } from '../src/data/comentarios.ts'
import { CORRECOES } from '../src/data/correcoes.ts'
import { FASES_12153 } from '../src/data/fases.ts'
import { NOTAS_ARTIGO } from '../src/data/mensagens.ts'

const artigo = (fase: number) => FASES_12153.find((f) => f.id === fase)!.artigo
const celula = (t: string) => t.replace(/\|/g, '\\|').replace(/\[(.+?)\]/g, '**[$1]**')
const lista = (base: string) => Object.entries(COMENTARIOS).filter(([, c]) => c.base === base).map(([n]) => n).join(', ')

const texto = `# Registro jurídico e de conteúdo

Conferência feita em 25/12/2026. Gerado por \`scripts/gerar-registro.ts\`; edite os dados, não este arquivo.

## Fontes

| Fonte | Uso |
|---|---|
| [Lei nº 12.153/2009, Portal do Planalto](https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/lei/l12153.htm) | Conferência do texto dos 28 artigos |
| Lei nº 12.153/2009, publicação original no site da Câmara dos Deputados | Texto de \`src/data/lei.json\` |
| [Lei nº 9.099/1995, Portal do Planalto](https://www.planalto.gov.br/ccivil_03/leis/l9099.htm) | Explicações que dependem de aplicação subsidiária |
| [Lei nº 13.105/2015 (CPC), art. 1.046, § 4º](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm) | Notas dos arts. 6º e 27 |
| Súmula 376 do STJ | Explicações sobre mandado de segurança contra ato de juizado |
| Caderno TEC Concursos (PDF) | 68 questões e gabarito |
| PDF da trilha | 133 itens de lacunas e a divisão em 33 fases |

O texto dos 28 artigos é idêntico nas duas fontes oficiais. O Planalto não mostra alterações desde a publicação, só os vetos ao art. 2º, § 3º, e ao art. 19, § 4º.
A Câmara remete à ADI nº 6.556/2020. O mérito dela **não foi verificado** aqui.

## Mudanças em relação ao PDF da trilha (${CORRECOES.length} de 133 itens)

A lacuna aparece entre colchetes.

| Artigo | Item | Tipo | Antes | Agora | Motivo |
|---|---|---|---|---|---|
${CORRECOES.map((c) => `| ${artigo(c.fase)} | ${c.item} | ${c.tipo} | ${celula(c.antes)} | ${celula(c.depois)} | ${celula(c.motivo)} |`).join('\n')}

## Divergências com o briefing

- O exemplo “Unidade 1: Competência e Partes (Art. 1º a 5º)” não corresponde ao Módulo 1 definido no próprio briefing (arts. 1º e 2º). O app mostra “Estrutura e Competência (Art. 1º e 2º)”.
- O exemplo do art. 2º (“conciliar, processar, julgar e executar”) não é o texto da lei, que diz “processar, conciliar e julgar”. O app usa o texto da lei.
- O briefing citava várias bancas. As 68 questões do caderno são da VUNESP.

## Questões

- Enunciados, alternativas, numeração e gabarito são os do caderno. As questões 67 e 68 têm quatro alternativas no original. Os erros de digitação do original foram mantidos.
- As explicações foram escritas para o app com base na lei. Não são comentários da banca nem do TEC Concursos.
- Exigem outra norma ou interpretação: ${lista('integracao') || 'nenhuma'}.
- Dependem de jurisprudência: ${lista('jurisprudencia') || 'nenhuma'}.

### Observações sobre questões

${Object.entries(COMENTARIOS).filter(([, c]) => c.observacao).map(([n, c]) => `- **Questão ${n}:** ${c.observacao}`).join('\n')}

## Notas por artigo

${Object.entries(NOTAS_ARTIGO).map(([a, t]) => `- **Art. ${a}:** ${t}`).join('\n')}

## Pendências

- Revisão das 68 explicações por um profissional do Direito.
- Mérito e efeitos da ADI nº 6.556/2020.
`
writeFileSync(new URL('../docs/REGISTRO_JURIDICO.md', import.meta.url), texto)
