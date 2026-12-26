// Gera docs/REGISTRO_JURIDICO_{1111,963,850}.md a partir dos dados do app: npx vite-node scripts/gerar-registro-tjsp.ts
import { writeFileSync } from 'node:fs'
import { ordinal } from '../src/data/artigos'
import { intervaloDeArtigos, nomeDaFase, numeroDoModulo, trilhaPorId } from '../src/data/trilhas'

const PROPRIO: Record<string, { fontes: string[]; notas: string[]; pendencias: string[] }> = {
  1111: {
    fontes: [
      'PDF da Lei Complementar nº 1.111/2010 enviado pelo usuário | Texto em vigor dos 56 artigos (`src/data/lc1111/lei.json`)',
      '[Texto compilado, Assembleia Legislativa de São Paulo](https://www.al.sp.gov.br/repositorio/legislacao/lei.complementar/2010/compilacao-lei.complementar-1111-25.05.2010.html) | Segunda fonte: todos os dispositivos conferem; última alteração: Lei Complementar nº 1.441, de 05/05/2026',
    ],
    notas: [
      'Entraram todos os artigos: 1º a 51, 37-A, 37-B e os três das Disposições Transitórias (DT). Os anexos ficaram de fora.',
      'Três alternativas erradas do caderno trazem regras revogadas ou o texto da lei com lapsos. Estão nas observações abaixo.',
    ],
    pendencias: [],
  },
  963: {
    fontes: [
      'Relatório de legislação do TJSP (PDF) enviado pelo usuário | Texto dos 43 artigos (`src/data/res963/lei.json`)',
      '[Portal de legislação do TJSP](https://esaj.tjsp.jus.br/gecon/legislacao/find/229313) | Segunda fonte: os 128 dispositivos são iguais',
    ],
    notas: [
      'O portal remete ao Provimento CSM nº 2.834/2026, que não faz parte dos arquivos enviados e não foi incluído.',
      'A questão 25 está sem o parêntese final no enunciado. O erro do caderno foi mantido.',
    ],
    pendencias: ['Leitura do Provimento CSM nº 2.834/2026.'],
  },
  850: {
    fontes: [
      'Relatório de legislação do TJSP (PDF) enviado pelo usuário | Texto compilado dos 40 artigos (`src/data/res850/lei.json`)',
      '[Portal de legislação do TJSP](https://esaj.tjsp.jus.br/gecon/legislacao/find/196070) | Segunda fonte: os 148 dispositivos são iguais, já com a Resolução nº 864/2022',
    ],
    notas: [
      'No caderno, a questão 14 repete a 1, e a 15 repete a 2. As quatro foram mantidas, em fases diferentes.',
      'Os lapsos do texto oficial foram mantidos: “artigo 29” no art. 29 (as pessoas estão no art. 28), “aproximálo(a)” e “confidenciabilidade”.',
    ],
    pendencias: ['Leitura da Portaria nº 10.263/2023, que regulamenta o art. 28, § 2º.'],
  },
}

for (const [id, x] of Object.entries(PROPRIO)) {
  const t = trilhaPorId(id)!
  const integracao = Object.entries(t.comentarios).filter(([, c]) => c.base === 'integracao').map(([n]) => n).join(', ') || 'nenhuma'
  const literais = t.lacunas.filter((l) => l.tipo === 'literal').length
  const lista = (itens: string[]) => itens.map((i) => `- ${i}`).join('\n')
  const observacoes = Object.entries(t.comentarios).filter(([, c]) => c.observacao).map(([n, c]) => `**Questão ${n}:** ${c.observacao}`)
  const notas = t.texto.filter((a) => t.notas[a.artigo]).map((a) => `**Art. ${ordinal(a.artigo)}:** ${t.notas[a.artigo]}`)
  writeFileSync(new URL(`../docs/REGISTRO_JURIDICO_${id}.md`, import.meta.url), `# Registro jurídico e de conteúdo: ${t.lei}

Conferência feita em 25/12/2026. Gerado por \`scripts/gerar-registro-tjsp.ts\`; edite os dados, não este arquivo.

## Fontes

| Fonte | Uso |
|---|---|
${x.fontes.map((f) => `| ${f} |`).join('\n')}
| Caderno NEAF Questões (PDF) enviado pelo usuário | ${t.questoes.length} questões e gabarito |

O usuário informou, em 25/12/2026, que tem autorização para publicar as questões do NEAF. Os dados da conta impressos no PDF não foram incluídos.

## O que foi decidido para o app

O usuário pediu o texto inteiro da norma. Não houve PDF de planejamento: a divisão em ${t.modulos.length} módulos e ${t.fases.length} fases segue o modelo das trilhas anteriores, na ordem da norma.
Dos ${t.lacunas.length} exercícios de lacunas, ${literais} repetem o texto da norma, conferido por teste automático, e ${t.lacunas.length - literais} são de fixação, escritos para o app.

${t.modulos.map((m) => `- **Módulo ${numeroDoModulo(m.id)}, ${m.titulo}** (${intervaloDeArtigos(m.id).replace(/\u00a0/g, ' ')}): ${t.fases.filter((f) => f.modulo === m.id).map((f) => (f.tipo === 'artigo' ? `art. ${ordinal(f.artigo)}` : `${nomeDaFase(f)} [${f.nivel}] (${f.questoes.join(', ')})`)).join('; ')}`).join('\n')}

- Cada questão vem depois de todos os artigos que a explicação dela cita. O teste automático confere.
- Os níveis de dificuldade foram avaliados para o app; não vêm do caderno.

## Questões

- Enunciados, alternativas, numeração e gabarito são os do caderno, com os erros de digitação do original.
- As explicações foram escritas para o app com base na norma. Não são comentários do NEAF nem de banca.
- Exigem outra norma ou interpretação: ${integracao}.
${lista(x.notas)}

### Observações sobre questões

${lista(observacoes)}

## Notas por artigo

${lista(notas)}

## Pendências

- Revisão das ${Object.keys(t.comentarios).length} explicações e dos exercícios de fixação por um profissional do Direito.
${lista(x.pendencias)}
`.replace(/\n{2,}$/, '\n').replace(/\n+$/, '\n'))
}
