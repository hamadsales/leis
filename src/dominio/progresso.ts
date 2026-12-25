import { FASES, faseVizinha, type Trilha } from '../data/trilhas'
import { REGRAS } from './config'
import { DIA } from './datas'
import type { EstadoPerfil } from './estado'
import { ITENS, itemDe } from './itens'
import { porPrioridade, venceu, type CartaoRevisao } from './revisao'

export type SituacaoFase = 'concluida' | 'atual' | 'bloqueada'

export const faseConcluida = (e: EstadoPerfil, id: number) => Boolean(e.fases[id]?.concluidaEm)
export function faseLiberada(e: EstadoPerfil, id: number): boolean {
  const anterior = faseVizinha(id, -1)
  return !anterior || faseConcluida(e, id) || faseConcluida(e, anterior.id)
}

export function situacaoDaFase(e: EstadoPerfil, id: number): SituacaoFase {
  if (faseConcluida(e, id)) return 'concluida'
  return faseLiberada(e, id) ? 'atual' : 'bloqueada'
}

export const faseAtual = (e: EstadoPerfil, trilha: Trilha) => trilha.fases.find((f) => situacaoDaFase(e, f.id) === 'atual') ?? null

export function percentualDoModulo(e: EstadoPerfil, modulo: number): number {
  const fs = FASES.filter((f) => f.modulo === modulo)
  return Math.floor((100 * fs.filter((f) => faseConcluida(e, f.id)).length) / fs.length)
}
export const moduloConcluido = (e: EstadoPerfil, modulo: number) => percentualDoModulo(e, modulo) === 100
/** Sem trilha, conta todas. */
export const fasesConcluidas = (e: EstadoPerfil, trilha?: Trilha) => (trilha?.fases ?? FASES).filter((f) => faseConcluida(e, f.id)).length
export const percentualGeral = (e: EstadoPerfil, trilha?: Trilha) => Math.floor((100 * fasesConcluidas(e, trilha)) / (trilha?.fases ?? FASES).length)

export function estatisticas(e: EstadoPerfil, trilha?: Trilha) {
  let tentativas = 0, acertos = 0, questoesCertas = 0, questoesErradas = 0
  for (const [id, r] of Object.entries(e.respostas)) {
    if (trilha && ITENS.get(id)?.trilha !== trilha) continue
    tentativas += r.tentativas
    acertos += r.acertos
    if (ITENS.get(id)?.tipo === 'questao') r.ultimaCerta ? questoesCertas++ : questoesErradas++
  }
  return { tentativas, acertos, questoesCertas, questoesErradas, aproveitamento: tentativas ? Math.floor((100 * acertos) / tentativas) : null }
}

export interface Dificuldade { trilha: Trilha; artigo: number; tentativas: number; erros: number; taxa: number }

/** Taxa de erro por artigo; cada questão conta para o artigo principal da sua fundamentação. */
export function dificuldades(e: EstadoPerfil): Dificuldade[] {
  const mapa = new Map<string, { trilha: Trilha; artigo: number; tentativas: number; erros: number }>()
  for (const [id, r] of Object.entries(e.respostas)) {
    const item = ITENS.get(id)
    if (!item) continue
    const chave = `${item.trilha.id}/${item.artigos[0]}`
    const a = mapa.get(chave) ?? { trilha: item.trilha, artigo: item.artigos[0], tentativas: 0, erros: 0 }
    a.tentativas += r.tentativas
    a.erros += r.tentativas - r.acertos
    mapa.set(chave, a)
  }
  return [...mapa.values()].filter((a) => a.erros > 0)
    .map((a) => ({ ...a, taxa: a.erros / a.tentativas }))
    .sort((x, y) => y.taxa - x.taxa || y.erros - x.erros)
}

export const cartoes = (e: EstadoPerfil): CartaoRevisao[] => Object.values(e.revisao).filter((c) => ITENS.has(c.id)).sort(porPrioridade)
export const cartoesVencidos = (e: EstadoPerfil, agora: number) => cartoes(e).filter((c) => venceu(c, agora))

export interface FaseParaRever { fase: number; pendentes: number; diasSemPraticar: number }

/** Fases com erros vencidos ou concluídas há muito tempo sem prática. */
export function fasesParaRever(e: EstadoPerfil, agora: number): FaseParaRever[] {
  const pendentes = new Map<number, number>()
  for (const c of cartoesVencidos(e, agora)) {
    const f = itemDe(c.id).fase
    pendentes.set(f, (pendentes.get(f) ?? 0) + 1)
  }
  return FASES.flatMap((f): FaseParaRever[] => {
    const p = e.fases[f.id]
    const dias = p ? Math.floor((agora - p.ultimaEm) / DIA) : 0
    const n = pendentes.get(f.id) ?? 0
    return n > 0 || (p?.concluidaEm && dias >= REGRAS.diasParaReverFase) ? [{ fase: f.id, pendentes: n, diasSemPraticar: dias }] : []
  }).sort((a, b) => b.pendentes - a.pendentes || b.diasSemPraticar - a.diasSemPraticar)
}

export const palavrasPendentes = (e: EstadoPerfil) =>
  Object.values(e.palavras).filter((p) => p.acertosSeguidos < 2 && ITENS.has(p.item)).sort((a, b) => b.erros - a.erros || b.em - a.em)

/** Itens para uma revisão geral: vencidos por prioridade; depois os mais frágeis; por fim, conteúdo já visto. A fase de reserva completa a lista de quem ainda não estudou. */
export function montarRevisao(e: EstadoPerfil, agora: number, reserva = 1): string[] {
  const ordem = [
    ...cartoesVencidos(e, agora).map((c) => c.id),
    ...cartoes(e).map((c) => c.id),
    ...Object.entries(e.respostas).sort((a, b) => a[1].em - b[1].em).map(([id]) => id),
    ...[...ITENS.values()].filter((i) => i.fase === reserva).map((i) => i.id),
  ].filter((id) => ITENS.has(id))
  return [...new Set(ordem)].slice(0, REGRAS.tamanhoRevisao)
}
