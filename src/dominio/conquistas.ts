import { FASES, numeroDoModulo, trilhaPorId, TRILHAS, type Trilha } from '../data/trilhas'
import { maiorSequencia } from './datas'
import type { EstadoPerfil } from './estado'
import { estatisticas, faseConcluida, fasesConcluidas, moduloConcluido } from './progresso'

export interface Conquista {
  id: string
  titulo: string
  descricao: string
  icone: 'livro' | 'alvo' | 'chama' | 'escudo' | 'trofeu' | 'estrela'
  meta: number
  /** Trilha a que pertence; sem ela, vale para o app todo. */
  trilha?: string
  valor: (e: EstadoPerfil) => number
}

const artigos = (e: EstadoPerfil, trilha?: Trilha) => (trilha?.fases ?? FASES).filter((f) => f.tipo === 'artigo' && faseConcluida(e, f.id)).length
const questoes = (e: EstadoPerfil, trilha?: Trilha) => estatisticas(e, trilha).questoesCertas
const dias = (e: EstadoPerfil) => maiorSequencia(e.diasDeEstudo)
const perfeitas = (e: EstadoPerfil) => FASES.filter((f) => faseConcluida(e, f.id) && e.fases[f.id].melhorPercentual === 100).length

const nivel = (id: string, icone: Conquista['icone'], valor: Conquista['valor'], itens: [meta: number, titulo: string, descricao: string][]): Conquista[] =>
  itens.map(([meta, titulo, descricao]) => ({ id: `${id}-${meta}`, titulo, descricao, icone, meta, valor }))

const [L12153, L9099, L1111, R963, R850] = ['12153', '9099', '1111', '963', '850'].map((id) => trilhaPorId(id)!)
const da = (t: Trilha, cs: Conquista[]): Conquista[] => cs.map((c) => ({ ...c, trilha: t.id }))
const modulos = (t: Trilha): Conquista[] => t.modulos.map((m) => ({
  id: `modulo-${m.id}`, titulo: `Módulo ${numeroDoModulo(m.id)}`, descricao: `Conclua o módulo ${m.titulo.toLowerCase()}`,
  icone: 'trofeu', meta: 1, valor: (e) => (moduloConcluido(e, m.id) ? 1 : 0),
}))

/** Conjunto padrão de uma trilha: todos os artigos, metade e total das questões, módulos e trilha inteira. */
const completa = (t: Trilha, leitor: string, guardiao: string): Conquista[] => {
  const [arts, qs] = [t.fases.filter((f) => f.tipo === 'artigo').length, t.questoes.length - t.anuladas.length - t.foraDoRecorte.length]
  return da(t, [
    ...nivel(`${t.id}-artigos`, 'livro', (e) => artigos(e, t), [[arts, leitor, `Conclua os ${arts} artigos`]]),
    ...nivel(`${t.id}-questoes`, 'alvo', (e) => questoes(e, t), [
      [Math.floor(qs / 2), 'Meio caderno', `Tenha ${Math.floor(qs / 2)} questões certas`],
      [qs, 'Caderno fechado', `Tenha as ${qs} questões certas`],
    ]),
    ...modulos(t),
    { id: `${t.id}-completa`, titulo: guardiao, descricao: `Conclua as ${t.fases.length} fases da trilha`, icone: 'trofeu', meta: t.fases.length, valor: (e) => fasesConcluidas(e, t) },
  ])
}

/** Os ids ficam gravados no progresso de quem já ganhou: não mude nem reaproveite. */
export const CONQUISTAS: Conquista[] = [
  ...nivel('artigos', 'livro', (e) => artigos(e), [
    [1, 'Primeiro artigo', 'Conclua uma fase de artigo'],
    [10, 'Dez artigos', 'Conclua 10 artigos'],
  ]),
  ...nivel('questoes', 'alvo', (e) => questoes(e), [
    [10, 'Mira afiada', 'Tenha 10 questões certas'],
  ]),
  ...nivel('dias', 'chama', dias, [
    [3, 'Aquecendo', 'Estude 3 dias seguidos'],
    [7, 'Semana de fogo', 'Estude 7 dias seguidos'],
    [30, 'Mês inabalável', 'Estude 30 dias seguidos'],
  ]),
  ...nivel('revisao', 'escudo', (e) => e.revisoesCertas, [
    [10, 'Aprendiz dos erros', 'Acerte 10 itens em revisões'],
    [50, 'Memória blindada', 'Acerte 50 itens em revisões'],
  ]),
  ...nivel('perfeitas', 'estrela', perfeitas, [
    [1, 'Fase perfeita', 'Conclua uma fase com 100%'],
    [10, 'Colecionador de estrelas', 'Conclua 10 fases com 100%'],
  ]),
  ...da(L12153, [
    ...nivel('artigos', 'livro', (e) => artigos(e, L12153), [[28, 'Lei seca completa', 'Conclua os 28 artigos']]),
    ...nivel('questoes', 'alvo', (e) => questoes(e, L12153), [
      [34, 'Meio caderno', 'Tenha 34 questões certas'],
      [68, 'Caderno fechado', 'Tenha as 68 questões certas'],
    ]),
    ...modulos(L12153),
    { id: 'lei-completa', titulo: 'Guardião da Lei', descricao: 'Conclua as 33 fases da trilha', icone: 'trofeu', meta: L12153.fases.length, valor: (e) => fasesConcluidas(e, L12153) },
  ]),
  ...da(L9099, [
    ...nivel('9099-artigos', 'livro', (e) => artigos(e, L9099), [[44, 'Lei seca dos Juizados', 'Conclua os 44 artigos']]),
    ...nivel('9099-questoes', 'alvo', (e) => questoes(e, L9099), [
      [36, 'Meio caderno', 'Tenha 36 questões certas'],
      [70, 'Caderno fechado', 'Tenha as 70 questões certas'],
    ]),
    ...modulos(L9099),
    { id: '9099-recorte-completo', titulo: 'Guardião dos Juizados', descricao: 'Conclua as 62 fases da trilha', icone: 'trofeu', meta: L9099.fases.length, valor: (e) => fasesConcluidas(e, L9099) },
  ]),
  ...completa(L1111, 'Letra da carreira', 'Guardião da Carreira'),
  ...completa(R963, 'Leitor do eproc', 'Guardião do eproc'),
  ...completa(R850, 'Leitor do teletrabalho', 'Guardião do Teletrabalho'),
]

/** Conquistas gerais e, depois, as de cada trilha. */
export const GRUPOS_DE_CONQUISTAS = [
  { titulo: 'Gerais', itens: CONQUISTAS.filter((c) => !c.trilha) },
  ...TRILHAS.map((t) => ({ titulo: t.lei, itens: CONQUISTAS.filter((c) => c.trilha === t.id) })),
]

/** Registra as conquistas recém-atingidas. Uma conquista ganha não é retirada depois. */
export function aplicarConquistas(e: EstadoPerfil, agora: number): EstadoPerfil {
  const novas = CONQUISTAS.filter((c) => !e.conquistas[c.id] && c.valor(e) >= c.meta)
  if (!novas.length) return e
  return { ...e, conquistas: { ...e.conquistas, ...Object.fromEntries(novas.map((c) => [c.id, agora])) } }
}
