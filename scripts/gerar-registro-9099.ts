// Gera docs/REGISTRO_JURIDICO_9099.md a partir dos dados do app: npx vite-node scripts/gerar-registro-9099.ts
import { writeFileSync } from 'node:fs'
import { ordinal } from '../src/data/artigos'
import { intervaloDeArtigos, nomeDaFase, numeroDoModulo, trilhaPorId } from '../src/data/trilhas'

const t = trilhaPorId('9099')!
const lista = (base: string) => Object.entries(t.comentarios).filter(([, c]) => c.base === base).map(([n]) => n).join(', ') || 'nenhuma'
const literais = t.lacunas.filter((l) => l.tipo === 'literal').length

const texto = `# Registro jurídico e de conteúdo: Lei nº 9.099/1995, arts. 3º a 19, 60 a 83, 88 e 89

Conferência feita em 25/12/2026. Gerado por \`scripts/gerar-registro-9099.ts\`; edite os dados, não este arquivo.

## Fontes

| Fonte | Uso |
|---|---|
| [Lei nº 9.099/1995, Portal do Planalto](https://www.planalto.gov.br/ccivil_03/leis/l9099.htm) | Texto em vigor dos 44 artigos (\`src/data/lei9099/lei.json\`) |
| [Lei nº 9.099/1995, norma atualizada, Câmara dos Deputados](https://www2.camara.leg.br/legin/fed/lei/1995/lei-9099-26-setembro-1995-348608-normaatualizada-pl.html) | Segunda fonte: os 44 artigos são idênticos |
| [Código Penal](https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm), art. 77 | Questão 66 |
| [Código de Processo Penal](https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm), arts. 394, 538, 581, 593, 598, 600 e 798 | Nota do art. 12-A; questões 24, 43, 49, 52, 53, 54 e 56 |
| [Código de Processo Civil](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm), arts. 1.062 e 1.063 (redação da [Lei nº 14.976/2024](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/L14976.htm)) | Notas dos arts. 3º e 10 |
| [Lei nº 11.340/2006](https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11340.htm), art. 41, e [ECA](https://www.planalto.gov.br/ccivil_03/leis/l8069.htm), art. 226, § 1º | Casos em que a Lei nº 9.099/1995 não se aplica |
| [Enciclopédia de precedentes do TJMG](https://www8.tjmg.jus.br/enciclopedia-nugep/DaSuspensaoCondicionaldoProcesso.html) | Tema 920 e Súmulas 337 e 667 do STJ; Súmula 723 do STF |
| [STF, ADPF 395](https://legis.senado.leg.br/norma/27409139) e [ADPF 444](https://legis.senado.leg.br/norma/27409167) | Condução coercitiva para interrogatório |
| Caderno TEC Concursos (PDF) | 72 questões e gabarito |

A Súmula Vinculante 35 do STF e as decisões do STF nas ADPFs 395 e 444 foram conferidas por resultados de busca, não pela leitura dos acórdãos.

## O que foi decidido para o app

O recorte de artigos foi definido pelo usuário em 25/12/2026 e substitui a primeira versão, que ia do art. 60 ao 92.

Não houve PDF de planejamento para esta lei. A divisão em ${t.modulos.length} módulos e ${t.fases.length} fases segue o modelo da primeira trilha, na ordem da lei.
Dos ${t.lacunas.length} exercícios de lacunas, ${literais} repetem a letra da lei, conferida por teste automático, e ${t.lacunas.length - literais} são de fixação, escritos para o app.

${t.modulos.map((m) => `- **Módulo ${numeroDoModulo(m.id)}, ${m.titulo}** (${intervaloDeArtigos(m.id).replace(/\u00a0/g, ' ')}): ${t.fases.filter((f) => f.modulo === m.id).map((f) => (f.tipo === 'artigo' ? `art. ${ordinal(f.artigo)}` : `${nomeDaFase(f)} [${f.nivel}] (${f.questoes.join(', ')})`)).join('; ')}`).join('\n')}

### Ordem e dificuldade

- Cada questão vem depois de todos os artigos que a explicação dela cita. O teste automático confere.
- Fácil: a letra de um artigo ou de um assunto só. Médio: caso prático, detalhe ou dois artigos comparados. Difícil: vários artigos na mesma questão, outra lei ou jurisprudência.
- Os níveis foram avaliados para o app; não vêm do caderno nem de estatística de acertos.
- O caderno só tem questões da parte criminal. Os arts. 3º a 19 têm exercícios de lacunas, sem fases de questões.

## Questões

- Enunciados, alternativas, numeração e gabarito são os do caderno. Os erros de digitação do original foram mantidos. O título impresso no caderno diz “Lei 9.099/15”; a lei é de 1995.
- **A questão ${t.anuladas.join(', ')} foi anulada** e não tem resposta no caderno. Aparece em “Fontes e correções”, fora das fases.
- **A questão ${t.foraDoRecorte.join(', ')} ficou fora das fases** porque trata só do art. 90-A. Também aparece em “Fontes e correções”.
- As questões 19, 23 e 36 citam o art. 90-A em uma alternativa errada. Continuam nas fases porque a resposta certa está dentro do recorte.
- Nas questões 32 e 65, os espaços sublinhados do original aparecem como “______”.
- As explicações foram escritas para o app com base na lei. Não são comentários da banca nem do TEC Concursos.
- Exigem outra norma ou interpretação: ${lista('integracao')}.
- Dependem de jurisprudência: ${lista('jurisprudencia')}.

### Observações sobre questões

${Object.entries(t.comentarios).filter(([, c]) => c.observacao).map(([n, c]) => `- **Questão ${n}:** ${c.observacao}`).join('\n')}

## Notas por artigo

${t.texto.filter((a) => t.notas[a.artigo]).map((a) => `- **Art. ${ordinal(a.artigo)}:** ${t.notas[a.artigo]}`).join('\n')}

## Pendências

- Revisão das ${Object.keys(t.comentarios).length} explicações e dos exercícios de fixação por um profissional do Direito.
- Leitura dos acórdãos do STF citados.
`
writeFileSync(new URL('../docs/REGISTRO_JURIDICO_9099.md', import.meta.url), texto)
