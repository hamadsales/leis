/** Gerador determinístico: a mesma semente mantém a ordem das opções após recarregar a página. */
export function embaralhar<T>(itens: readonly T[], semente: string): T[] {
  let h = 2166136261
  for (const c of semente) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  const sorteio = () => {
    h = (h + 0x6d2b79f5) | 0
    let t = Math.imul(h ^ (h >>> 15), 1 | h)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const r = [...itens]
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(sorteio() * (i + 1))
    ;[r[i], r[j]] = [r[j], r[i]]
  }
  return r
}
