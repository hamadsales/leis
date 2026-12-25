import { REGRAS } from './config'
import { DIA } from './datas'

export interface CartaoRevisao {
  /** Id do exercício ("a02-l1") ou da questão ("q17"). */
  id: string
  nivel: number
  venceEm: number
  erros: number
  acertos: number
  acertosSeguidos: number
  ultimaEm: number
}

const INTERVALOS = REGRAS.intervalosRevisao
export const NIVEL_MAXIMO = INTERVALOS.length - 1

/** Atualiza o cartão. Acertar sem cartão não cria nada: só entra na revisão o que foi errado. */
export function registrarNaRevisao(c: CartaoRevisao | undefined, id: string, acertou: boolean, agora: number): CartaoRevisao | undefined {
  if (!c) return acertou ? undefined : { id, nivel: 0, venceEm: agora, erros: 1, acertos: 0, acertosSeguidos: 0, ultimaEm: agora }
  // Praticar antes da hora conta como acerto, mas não alonga o intervalo.
  const adiantado = acertou && agora < c.venceEm
  const nivel = acertou ? (adiantado ? c.nivel : Math.min(NIVEL_MAXIMO, c.nivel + 1)) : Math.max(0, c.nivel - REGRAS.quedaAoErrar)
  return {
    id, nivel,
    venceEm: adiantado ? c.venceEm : agora + INTERVALOS[nivel] * DIA,
    erros: c.erros + (acertou ? 0 : 1),
    acertos: c.acertos + (acertou ? 1 : 0),
    acertosSeguidos: acertou ? c.acertosSeguidos + 1 : 0,
    ultimaEm: agora,
  }
}

export const indiceDeErro = (c: Pick<CartaoRevisao, 'erros' | 'acertos'>) => c.erros / Math.max(1, c.erros + c.acertos)
export const venceu = (c: CartaoRevisao, agora: number) => c.venceEm <= agora

/** Mais erros primeiro; em empate, o que venceu há mais tempo. */
export function porPrioridade(a: CartaoRevisao, b: CartaoRevisao): number {
  return indiceDeErro(b) - indiceDeErro(a) || b.erros - a.erros || a.venceEm - b.venceEm
}
