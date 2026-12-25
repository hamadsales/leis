export const MINUTO = 60_000
export const DIA = 86_400_000

/** Dia do calendário no fuso do aparelho, como AAAA-MM-DD. */
export function diaLocal(ms: number): string {
  const d = new Date(ms)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function diaAnterior(dia: string): string {
  const [a, m, d] = dia.split('-').map(Number)
  return diaLocal(new Date(a, m - 1, d - 1, 12).getTime())
}

/** Dias consecutivos de estudo terminando hoje, ou ontem se hoje ainda não houve atividade. */
export function sequenciaDeDias(dias: string[], agora: number): number {
  const feitos = new Set(dias)
  let dia = diaLocal(agora)
  if (!feitos.has(dia)) dia = diaAnterior(dia)
  let total = 0
  while (feitos.has(dia)) { total++; dia = diaAnterior(dia) }
  return total
}

export function maiorSequencia(dias: string[]): number {
  const feitos = new Set(dias)
  let maior = 0
  for (const inicio of feitos) {
    let n = 0
    for (let d = inicio; feitos.has(d); d = diaAnterior(d)) n++
    maior = Math.max(maior, n)
  }
  return maior
}
