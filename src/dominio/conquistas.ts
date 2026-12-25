import { FASES } from '../data/fases'
import { MODULOS } from '../data/modulos'
import { maiorSequencia } from './datas'
import type { EstadoPerfil } from './estado'
import { estatisticas, faseConcluida, fasesConcluidas, moduloConcluido } from './progresso'

export interface Conquista {
  id: string
  titulo: string
  descricao: string
  icone: 'livro' | 'alvo' | 'chama' | 'escudo' | 'trofeu' | 'estrela'
  meta: number
  valor: (e: EstadoPerfil) => number
}

const artigos = (e: EstadoPerfil) => FASES.filter((f) => f.tipo === 'artigo' && faseConcluida(e, f.id)).length
const questoes = (e: EstadoPerfil) => estatisticas(e).questoesCertas
const dias = (e: EstadoPerfil) => maiorSequencia(e.diasDeEstudo)
const perfeitas = (e: EstadoPerfil) => Object.values(e.fases).filter((f) => f.concluidaEm && f.melhorPercentual === 100).length

const nivel = (id: string, icone: Conquista['icone'], valor: Conquista['valor'], itens: [meta: number, titulo: string, descricao: string][]): Conquista[] =>
  itens.map(([meta, titulo, descricao]) => ({ id: `${id}-${meta}`, titulo, descricao, icone, meta, valor }))

export const CONQUISTAS: Conquista[] = [
  ...nivel('artigos', 'livro', artigos, [
    [1, 'Primeiro artigo', 'Conclua uma fase de artigo'],
    [10, 'Dez artigos', 'Conclua 10 artigos'],
    [28, 'Lei seca completa', 'Conclua os 28 artigos'],
  ]),
  ...nivel('questoes', 'alvo', questoes, [
    [10, 'Mira afiada', 'Tenha 10 questões certas'],
    [34, 'Meio caderno', 'Tenha 34 questões certas'],
    [68, 'Caderno fechado', 'Tenha as 68 questões certas'],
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
  ...MODULOS.map((m): Conquista => ({
    id: `modulo-${m.id}`, titulo: `Módulo ${m.id}`, descricao: `Conclua o módulo ${m.titulo.toLowerCase()}`,
    icone: 'trofeu', meta: 1, valor: (e) => (moduloConcluido(e, m.id) ? 1 : 0),
  })),
  { id: 'lei-completa', titulo: 'Guardião da Lei', descricao: 'Conclua as 33 fases da trilha', icone: 'trofeu', meta: FASES.length, valor: fasesConcluidas },
]

/** Registra as conquistas recém-atingidas. Uma conquista ganha não é retirada depois. */
export function aplicarConquistas(e: EstadoPerfil, agora: number): EstadoPerfil {
  const novas = CONQUISTAS.filter((c) => !e.conquistas[c.id] && c.valor(e) >= c.meta)
  if (!novas.length) return e
  return { ...e, conquistas: { ...e.conquistas, ...Object.fromEntries(novas.map((c) => [c.id, agora])) } }
}
