import { FASES, trilhaDe, type Trilha } from '../data/trilhas'
import type { ExercicioLacuna, Questao } from '../data/tipos'

/** Unidade praticável do app: um exercício de lacunas ou uma questão original. */
export type Item = { id: string; fase: number; trilha: Trilha; artigos: number[] } & (
  | { tipo: 'lacuna'; exercicio: ExercicioLacuna }
  | { tipo: 'questao'; questao: Questao }
)

export const idQuestao = (n: number, trilha: Trilha) => `${trilha.prefixo}q${String(n).padStart(2, '0')}`

export const ITENS = new Map<string, Item>()
for (const f of FASES) {
  const trilha = trilhaDe(f.id)
  if (f.tipo === 'artigo') {
    for (const exercicio of trilha.lacunas) {
      if (exercicio.artigo === f.artigo) ITENS.set(exercicio.id, { tipo: 'lacuna', id: exercicio.id, fase: f.id, trilha, artigos: [f.artigo], exercicio })
    }
  } else {
    for (const n of f.questoes) {
      const id = idQuestao(n, trilha)
      ITENS.set(id, { tipo: 'questao', id, fase: f.id, trilha, artigos: trilha.comentarios[n].artigos, questao: trilha.questoes.find((q) => q.numero === n)! })
    }
  }
}

export const itensDaFase = (fase: number) => [...ITENS.values()].filter((i) => i.fase === fase)
export const itemDe = (id: string): Item => {
  const i = ITENS.get(id)
  if (!i) throw new Error(`Item ${id} inexistente`)
  return i
}
