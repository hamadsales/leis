import type { LetraAlternativa } from '../data/tipos'
import { REGRAS } from './config'
import type { CartaoRevisao } from './revisao'
import type { Vidas } from './vidas'

export interface Configuracoes {
  vidasAtivas: boolean
  percentualMinimo: number
  sons: boolean
  animacoes: boolean
}

export interface ProgressoFase {
  concluidaEm: number | null
  melhorPercentual: number
  tentativas: number
  ultimaEm: number
}

export interface RegistroResposta {
  tentativas: number
  acertos: number
  ultimaCerta: boolean
  /** Última marcação: letra da questão ou palavras das lacunas. */
  ultimaMarcacao: string[]
  em: number
}

export interface PalavraErrada {
  item: string
  lacuna: number
  artigo: number
  correta: string
  marcadas: Record<string, number>
  erros: number
  acertosSeguidos: number
  em: number
}

export interface Correcao {
  certo: boolean
  detalhes: boolean[]
  xp: number
  bonus: number
  perdeuVida: boolean
}

export interface ResumoSessao {
  percentual: number
  aprovado: boolean
  primeiraConclusao: boolean
  xp: number
  erros: string[]
  vidasGanhas: number
  conquistas: string[]
}

export interface Sessao {
  chave: string
  modo: 'fase' | 'treino' | 'revisao'
  fase: number | null
  titulo: string
  semente: string
  total: number
  /** O primeiro da fila é o item atual. */
  fila: string[]
  /** Lacunas certas na primeira tentativa de cada item; é o que define o percentual da fase. */
  primeira: Record<string, { certas: number; total: number }>
  resolvidos: string[]
  errados: string[]
  marcacao: (string | null)[]
  correcao: Correcao | null
  combo: number
  xp: number
  acertosParaVida: number
  vidasGanhas: number
  bau: number | null
  conquistasAntes: string[]
  resumo: ResumoSessao | null
}

export interface EstadoPerfil {
  versao: 1
  id: string
  nome: string
  avatar: string
  criadoEm: number
  xp: number
  vidas: Vidas
  diasDeEstudo: string[]
  fases: Record<number, ProgressoFase>
  respostas: Record<string, RegistroResposta>
  revisao: Record<string, CartaoRevisao>
  palavras: Record<string, PalavraErrada>
  revisoesCertas: number
  conquistas: Record<string, number>
  baus: Record<number, number>
  sessoes: Record<string, Sessao>
  config: Configuracoes
  /** Quando cada parte mudou por último neste perfil. Na sincronização vence a mudança mais recente. */
  marcas?: Marcas
  /** XP e revisões que vieram de cada um dos outros aparelhos, para somar sem contar em dobro. */
  porAparelho?: Record<string, Contribuicao>
  /** Muda ao zerar ou restaurar uma cópia: a geração maior substitui as anteriores em todos os aparelhos. */
  geracao?: number
}

export interface Marcas { vidas?: number; config?: number; nome?: number; sessoes?: Record<string, number> }
export interface Contribuicao { xp: number; revisoes: number }

export function novoPerfil(id: string, nome: string, avatar: string, agora: number): EstadoPerfil {
  return {
    versao: 1, id, nome, avatar, criadoEm: agora, xp: 0,
    vidas: { quantidade: REGRAS.vidasMaximas, recargaDesde: null },
    diasDeEstudo: [], fases: {}, respostas: {}, revisao: {}, palavras: {}, revisoesCertas: 0, conquistas: {}, baus: {}, sessoes: {},
    config: { vidasAtivas: true, percentualMinimo: REGRAS.percentualMinimoPadrao, sons: true, animacoes: true },
  }
}

export type Marcacao = (string | null)[]
export type LetraOuNada = LetraAlternativa | null
