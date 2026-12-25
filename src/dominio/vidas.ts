import { REGRAS } from './config'
import { MINUTO } from './datas'

export interface Vidas {
  quantidade: number
  /** Início da contagem da próxima recarga; null quando cheio. */
  recargaDesde: number | null
}

const PASSO = REGRAS.minutosPorVida * MINUTO

/** Aplica as recargas já vencidas. Depende só do relógio, então recarregar a página não altera nada. */
export function atualizarVidas(v: Vidas, agora: number): Vidas {
  if (v.quantidade >= REGRAS.vidasMaximas) return v.recargaDesde === null ? v : { ...v, recargaDesde: null }
  if (v.recargaDesde === null || v.recargaDesde > agora) return { ...v, recargaDesde: agora }
  const ganhas = Math.floor((agora - v.recargaDesde) / PASSO)
  if (ganhas <= 0) return v
  const quantidade = Math.min(REGRAS.vidasMaximas, v.quantidade + ganhas)
  return { quantidade, recargaDesde: quantidade === REGRAS.vidasMaximas ? null : v.recargaDesde + ganhas * PASSO }
}

export function perderVida(v: Vidas, agora: number, n = 1): Vidas {
  const a = atualizarVidas(v, agora)
  return { quantidade: Math.max(0, a.quantidade - n), recargaDesde: a.recargaDesde ?? agora }
}

export function ganharVida(v: Vidas, agora: number): Vidas {
  const a = atualizarVidas(v, agora)
  const quantidade = Math.min(REGRAS.vidasMaximas, a.quantidade + 1)
  return { quantidade, recargaDesde: quantidade === REGRAS.vidasMaximas ? null : a.recargaDesde }
}

export function msParaProximaVida(v: Vidas, agora: number): number | null {
  return v.recargaDesde === null ? null : Math.max(0, v.recargaDesde + PASSO - agora)
}
