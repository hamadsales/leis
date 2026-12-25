import { COMENTARIOS } from '../data/comentarios'
import { FASES } from '../data/fases'
import gabaritoJson from '../data/gabarito.json'
import { LACUNAS } from '../data/lacunas'
import questoesJson from '../data/questoes.json'
import type { ExercicioLacuna, LetraAlternativa, Questao } from '../data/tipos'

export const QUESTOES = questoesJson as Questao[]
export const GABARITO = gabaritoJson as Record<string, LetraAlternativa>

/** Unidade praticável do app: um exercício de lacunas ou uma questão original. */
export type Item =
  | { tipo: 'lacuna'; id: string; fase: number; artigos: number[]; exercicio: ExercicioLacuna }
  | { tipo: 'questao'; id: string; fase: number; artigos: number[]; questao: Questao }

export const idQuestao = (n: number) => `q${String(n).padStart(2, '0')}`

export const ITENS = new Map<string, Item>()
for (const f of FASES) {
  if (f.tipo === 'artigo') {
    for (const exercicio of LACUNAS) {
      if (exercicio.artigo === f.artigo) ITENS.set(exercicio.id, { tipo: 'lacuna', id: exercicio.id, fase: f.id, artigos: [f.artigo], exercicio })
    }
  } else {
    for (const n of f.questoes) {
      const questao = QUESTOES.find((q) => q.numero === n)!
      ITENS.set(idQuestao(n), { tipo: 'questao', id: idQuestao(n), fase: f.id, artigos: COMENTARIOS[n].artigos, questao })
    }
  }
}

export const itensDaFase = (fase: number) => [...ITENS.values()].filter((i) => i.fase === fase)
export const itemDe = (id: string): Item => {
  const i = ITENS.get(id)
  if (!i) throw new Error(`Item ${id} inexistente`)
  return i
}
