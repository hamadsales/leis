import { exerciciosDoArtigo, type Linha } from './lacunas/construtor'
import type { Comentario, ExercicioLacuna, FaseArtigo, FaseQuestoes, Nivel } from './tipos'

/** Tudo o que uma fase de artigo precisa, escrito em um lugar só. */
export interface ConteudoArtigo {
  id: number
  artigo: number
  titulo: string
  rotulo: string
  dica: string
  literais: Linha[]
  fixacao: Linha[]
}

/** Os textos de fixação não usam o primeiro campo (dispositivo): o cartão mostra só o artigo. */
type Fixacao = [texto: string, distratores: string[]]

/** `nome` é o título da fase; com “|”, a segunda parte é o rótulo curto do mapa. */
export const art = (id: number, artigo: number, nome: string, dica: string, literais: Linha[], ...fixacao: Fixacao[]): ConteudoArtigo => {
  const [titulo, rotulo = titulo] = nome.split('|')
  return { id, artigo, titulo, rotulo, dica, literais, fixacao: fixacao.map(([t, d]) => ['', t, d]) }
}

export const lacunasDe = (conteudo: ConteudoArtigo[], prefixo: string): ExercicioLacuna[] =>
  conteudo.flatMap((c) => exerciciosDoArtigo(c.artigo, c.literais, c.fixacao.map(([, t, d]) => [[], t, d]), prefixo))

/** Fases dos artigos de um intervalo, na ordem da norma. */
export const fasesDe = (conteudo: ConteudoArtigo[]) => (modulo: number, de: number, ate: number): FaseArtigo[] =>
  conteudo.filter((c) => c.artigo >= de && c.artigo <= ate).map(({ id, artigo, titulo, rotulo }) => ({ tipo: 'artigo', id, modulo, artigo, titulo, rotulo }))

export const quest = (id: number, modulo: number, nivel: Nivel, nome: string, questoes: number[]): FaseQuestoes => {
  const [titulo, rotulo = titulo] = nome.split('|')
  return { tipo: 'questoes', id, modulo, nivel, titulo, rotulo, questoes }
}

export const dicasDe = (conteudo: ConteudoArtigo[], questoes: Record<number, string>): Record<number, string[]> =>
  Object.fromEntries([...conteudo.map((c) => [c.id, [c.dica]]), ...Object.entries(questoes).map(([id, d]) => [id, [d]])])

const comentario = (base: Comentario['base']) => (artigos: number[], texto: string, observacao?: string): Comentario => ({ artigos, base, texto, ...(observacao && { observacao }) })
export const lei = comentario('lei')
export const integracao = comentario('integracao')
