export type LetraAlternativa = 'A' | 'B' | 'C' | 'D' | 'E'

export interface Modulo {
  id: number
  titulo: string
  /** Título curto usado no cartão do topo da trilha. */
  tituloCurto: string
}

interface FaseBase {
  /** Número da fase na trilha (1 a 33). */
  id: number
  modulo: number
  titulo: string
  /** Rótulo curto exibido ao lado do nó da trilha. */
  rotulo: string
}
export interface FaseArtigo extends FaseBase {
  tipo: 'artigo'
  artigo: number
}
export interface FaseQuestoes extends FaseBase {
  tipo: 'questoes'
  questoes: number[]
}
export type Fase = FaseArtigo | FaseQuestoes

/**
 * literal: reproduz o texto da lei, conferido automaticamente com lei.json.
 * fixacao: item do PDF de planejamento da trilha, conferido manualmente.
 */
export type TipoLacuna = 'literal' | 'fixacao'

export interface ExercicioLacuna {
  id: string
  artigo: number
  tipo: TipoLacuna
  /** Ex.: "Art. 2º, § 1º, I" */
  dispositivo: string
  /** Parágrafos com as lacunas no formato [[resposta]]. */
  texto: string
  distratores: string[]
  /** Itens da lista da fase no PDF da trilha cobertos por este exercício. */
  itensTrilha: number[]
}

export interface Questao {
  numero: number
  tecId: string
  banca: string
  prova: string
  ano: number
  assunto: string
  enunciado: string[]
  alternativas: { letra: LetraAlternativa; texto: string }[]
  destaques: { texto: string; estilo: 'b' | 'i' }[]
}

/**
 * lei: resolve-se pela Lei nº 12.153/2009.
 * integracao: exige outra lei ou interpretação; não está literal na Lei nº 12.153/2009.
 * jurisprudencia: depende de súmula ou entendimento de tribunal.
 */
export type BaseComentario = 'lei' | 'integracao' | 'jurisprudencia'

export interface Comentario {
  artigos: number[]
  base: BaseComentario
  texto: string
  observacao?: string
}
