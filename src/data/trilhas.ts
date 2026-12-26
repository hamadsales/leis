import { ehTransitorio, ordinal } from './artigos'
import { COMENTARIOS } from './comentarios'
import { FASES_12153 } from './fases'
import gabarito12153 from './gabarito.json'
import { LACUNAS_12153 } from './lacunas'
import { COMENTARIOS_9099 } from './lei9099/comentarios'
import { ANULADAS_9099, FASES_9099, FASES_ANTIGAS_9099, FORA_DO_RECORTE_9099 } from './lei9099/fases'
import gabarito9099 from './lei9099/gabarito.json'
import { COMENTARIOS_1111 } from './lc1111/comentarios'
import gabarito1111 from './lc1111/gabarito.json'
import lei1111 from './lc1111/lei.json'
import questoes1111 from './lc1111/questoes.json'
import { DICAS_1111, FASES_1111, LACUNAS_1111, MODULOS_1111, NOTAS_1111 } from './lc1111/trilha'
import { ARTIGOS_3_A_19 } from './lei9099/lacunas3a19'
import { ARTIGOS_60_A_76 } from './lei9099/lacunas60a76'
import { ARTIGOS_77_A_89 } from './lei9099/lacunas77a89'
import lei9099 from './lei9099/lei.json'
import { DICAS_9099, NOTAS_9099 } from './lei9099/mensagens'
import { MODULOS_9099 } from './lei9099/modulos'
import questoes9099 from './lei9099/questoes.json'
import lei12153 from './lei.json'
import { DICAS, NOTAS_ARTIGO } from './mensagens'
import { MODULOS_12153 } from './modulos'
import questoes12153 from './questoes.json'
import { COMENTARIOS_850 } from './res850/comentarios'
import gabarito850 from './res850/gabarito.json'
import lei850 from './res850/lei.json'
import questoes850 from './res850/questoes.json'
import { DICAS_850, FASES_850, LACUNAS_850, MODULOS_850, NOTAS_850 } from './res850/trilha'
import { COMENTARIOS_963 } from './res963/comentarios'
import gabarito963 from './res963/gabarito.json'
import lei963 from './res963/lei.json'
import questoes963 from './res963/questoes.json'
import { DICAS_963, FASES_963, LACUNAS_963, MODULOS_963, NOTAS_963 } from './res963/trilha'
import type { Comentario, ExercicioLacuna, Fase, LetraAlternativa, Modulo, Questao } from './tipos'

export interface Trilha {
  id: string
  /** Faixa dos ids de fases e módulos: 0 → 1 a 99, 100 → 101 a 199. A ordem é a das listas, não a dos ids. */
  base: number
  lei: string
  leiCurta: string
  nome: string
  /** O que da lei entra na trilha, quando não é a lei inteira. */
  recorte?: string
  modulos: Modulo[]
  fases: Fase[]
  lacunas: ExercicioLacuna[]
  texto: { artigo: number; dispositivos: string[] }[]
  /** Onde o texto foi conferido. `site` completa “Texto conferido com…” e o link “Abrir…”. */
  fonte: { url: string; site: string; nota: string }
  /** De onde vêm as questões e o gabarito. */
  caderno: 'TEC Concursos' | 'NEAF Questões'
  questoes: Questao[]
  gabarito: Record<string, LetraAlternativa>
  /** Questões anuladas pela banca: ficam no Registro, fora das fases. */
  anuladas: number[]
  /** Questões que só tratam de artigos fora do recorte: também ficam no Registro. */
  foraDoRecorte: number[]
  /** Fases de questões de uma divisão anterior já publicada, para reconhecer o que foi concluído nela. */
  antigas?: Record<number, number[]>
  comentarios: Record<number, Comentario>
  dicas: Record<number, string[]>
  notas: Record<number, string>
  /** Prefixo dos ids das questões. Os ids estão gravados no progresso: não mude. */
  prefixo: string
}

/**
 * Para criar outra trilha: some uma entrada aqui, com base e prefixo próprios.
 * Os ids da primeira não têm prefixo porque já existiam no progresso salvo.
 */
export const TRILHAS: Trilha[] = [
  {
    id: '12153', base: 0, prefixo: '', lei: 'Lei nº 12.153/2009', leiCurta: 'Lei 12.153', nome: 'Juizados Especiais da Fazenda Pública',
    modulos: MODULOS_12153, fases: FASES_12153, lacunas: LACUNAS_12153, caderno: 'TEC Concursos', texto: lei12153,
    fonte: { url: 'https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/lei/l12153.htm', site: 'Portal do Planalto', nota: 'A página não registra alterações desde a publicação, só dois vetos.' },
    questoes: questoes12153 as Questao[], gabarito: gabarito12153 as Record<string, LetraAlternativa>, anuladas: [], foraDoRecorte: [],
    comentarios: COMENTARIOS, dicas: DICAS, notas: NOTAS_ARTIGO,
  },
  {
    id: '9099', base: 100, prefixo: '9099-', lei: 'Lei nº 9.099/1995', leiCurta: 'Lei 9.099', nome: 'Juizados Especiais Cíveis e Criminais', recorte: 'Arts. 3º a 19, 60 a 83, 88 e 89',
    modulos: MODULOS_9099, fases: FASES_9099, lacunas: [...ARTIGOS_3_A_19, ...ARTIGOS_60_A_76, ...ARTIGOS_77_A_89], caderno: 'TEC Concursos', texto: lei9099,
    fonte: { url: 'https://www.planalto.gov.br/ccivil_03/leis/l9099.htm', site: 'Portal do Planalto', nota: 'É o texto em vigor, já com as alterações até essa data. As mudanças importantes estão nas notas de cada artigo.' },
    questoes: questoes9099 as Questao[], gabarito: gabarito9099 as Record<string, LetraAlternativa>, anuladas: ANULADAS_9099,
    foraDoRecorte: FORA_DO_RECORTE_9099, antigas: FASES_ANTIGAS_9099,
    comentarios: COMENTARIOS_9099, dicas: DICAS_9099, notas: NOTAS_9099,
  },
  {
    id: '1111', base: 200, prefixo: '1111-', lei: 'Lei Complementar nº 1.111/2010', leiCurta: 'LC 1.111', nome: 'Plano de Cargos e Carreiras do TJSP',
    modulos: MODULOS_1111, fases: FASES_1111, lacunas: LACUNAS_1111, caderno: 'NEAF Questões', texto: lei1111,
    fonte: { url: 'https://www.al.sp.gov.br/repositorio/legislacao/lei.complementar/2010/compilacao-lei.complementar-1111-25.05.2010.html', site: 'site da Assembleia Legislativa', nota: 'É o texto em vigor, atualizado até a Lei Complementar nº 1.441, de 05/05/2026. Os anexos não foram incluídos. DT quer dizer Disposições Transitórias.' },
    questoes: questoes1111 as Questao[], gabarito: gabarito1111 as Record<string, LetraAlternativa>, anuladas: [], foraDoRecorte: [],
    comentarios: COMENTARIOS_1111, dicas: DICAS_1111, notas: NOTAS_1111,
  },
  {
    id: '963', base: 300, prefixo: '963-', lei: 'Resolução TJSP nº 963/2025', leiCurta: 'Res. 963', nome: 'Sistema eproc no TJSP',
    modulos: MODULOS_963, fases: FASES_963, lacunas: LACUNAS_963, caderno: 'NEAF Questões', texto: lei963,
    fonte: { url: 'https://esaj.tjsp.jus.br/gecon/legislacao/find/229313', site: 'portal de legislação do TJSP', nota: 'O portal não registra alterações no texto, só remete ao Provimento CSM nº 2.834/2026.' },
    questoes: questoes963 as Questao[], gabarito: gabarito963 as Record<string, LetraAlternativa>, anuladas: [], foraDoRecorte: [],
    comentarios: COMENTARIOS_963, dicas: DICAS_963, notas: NOTAS_963,
  },
  {
    id: '850', base: 400, prefixo: '850-', lei: 'Resolução TJSP nº 850/2021', leiCurta: 'Res. 850', nome: 'Teletrabalho no TJSP',
    modulos: MODULOS_850, fases: FASES_850, lacunas: LACUNAS_850, caderno: 'NEAF Questões', texto: lei850,
    fonte: { url: 'https://esaj.tjsp.jus.br/gecon/legislacao/find/196070', site: 'portal de legislação do TJSP', nota: 'É o texto compilado, já com as mudanças da Resolução nº 864/2022.' },
    questoes: questoes850 as Questao[], gabarito: gabarito850 as Record<string, LetraAlternativa>, anuladas: [], foraDoRecorte: [],
    comentarios: COMENTARIOS_850, dicas: DICAS_850, notas: NOTAS_850,
  },
]

export const FASES: Fase[] = TRILHAS.flatMap((t) => t.fases)

export const trilhaPorId = (id: string | null | undefined): Trilha | undefined => TRILHAS.find((t) => t.id === id)
/** Trilha dona de uma fase ou de um módulo, pela faixa do id. */
export function trilhaDe(id: number): Trilha {
  const t = TRILHAS.find((x) => x.base === Math.floor(id / 100) * 100)
  if (!t) throw new Error(`Nenhuma trilha tem o id ${id}`)
  return t
}
/** Número mostrado na tela: a posição na trilha, não o id. */
export const numeroDaFase = (id: number) => trilhaDe(id).fases.findIndex((f) => f.id === id) + 1
export const numeroDoModulo = (id: number) => trilhaDe(id).modulos.findIndex((m) => m.id === id) + 1
/** Fase anterior (-1) ou seguinte (1) na mesma trilha. */
export const faseVizinha = (id: number, passo: 1 | -1): Fase | undefined => trilhaDe(id).fases[numeroDaFase(id) - 1 + passo]

export const faseDe = (id: number): Fase => {
  const f = FASES.find((x) => x.id === id)
  if (!f) throw new Error(`Fase ${id} inexistente`)
  return f
}
export const moduloDe = (id: number): Modulo => trilhaDe(id).modulos.find((m) => m.id === id)!

export const nomeDaFase = (f: Fase) => (f.tipo === 'artigo' ? `Art. ${ordinal(f.artigo)} — ${f.titulo}` : `Questões — ${f.titulo}`)

/** Intervalo de artigos do módulo, calculado a partir das fases cadastradas. */
export function intervaloDeArtigos(modulo: number): string {
  const { fases, recorte } = trilhaDe(modulo)
  const doModulo = fases.flatMap((f) => (f.modulo === modulo && f.tipo === 'artigo' ? [f.artigo] : []))
  if (!doModulo.length && recorte) return recorte
  const arts = doModulo.length ? doModulo : fases.flatMap((f) => (f.tipo === 'artigo' ? [f.artigo] : []))
  const [a, b] = [Math.min(...arts), Math.max(...arts)]
  if (ehTransitorio(b)) return ehTransitorio(a) ? `Art.\u00a0${ordinal(a).split(' ')[0]}\u00a0a\u00a0${ordinal(b)}` : `Art.\u00a0${ordinal(a)}\u00a0a\u00a0${ordinal(Math.max(...arts.filter((x) => !ehTransitorio(x))))} e DT`
  if (a === b) return `Art.\u00a0${ordinal(a)}`
  return arts.length === 2 ? `Art.\u00a0${ordinal(a)}\u00a0e\u00a0${ordinal(b)}` : `Art.\u00a0${ordinal(a)}\u00a0a\u00a0${ordinal(b)}`
}
