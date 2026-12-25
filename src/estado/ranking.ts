import { sequenciaDeDias } from '../dominio/datas'
import { percentualGeral } from '../dominio/progresso'
import type { Banco } from './armazenamento'

export interface LinhaRanking {
  id: string
  nome: string
  avatar: string
  xp: number
  chamas: number
  progresso: number
  voce: boolean
}

/**
 * Fonte do ranking. Hoje só existe a local, com os perfis deste aparelho.
 * Para um ranking on-line, crie outra implementação que consulte o servidor
 * e troque a constante RANKING; a tela não precisa mudar.
 */
export interface FonteRanking {
  tipo: 'local' | 'online'
  listar(banco: Banco, agora: number): LinhaRanking[]
}

export const RANKING: FonteRanking = {
  tipo: 'local',
  listar: (banco, agora) =>
    Object.values(banco.perfis)
      .map((p) => ({
        id: p.id, nome: p.nome, avatar: p.avatar, xp: p.xp, chamas: sequenciaDeDias(p.diasDeEstudo, agora),
        progresso: percentualGeral(p), voce: p.id === banco.ativo,
      }))
      .sort((a, b) => b.xp - a.xp || b.progresso - a.progresso || a.nome.localeCompare(b.nome, 'pt-BR')),
}
