/** Artigos das Disposições Transitórias repetem os números do corpo da norma: o art. 1º delas é guardado como 1001. */
const TRANSITORIAS = 1000
export const ehTransitorio = (n: number) => n > TRANSITORIAS

/** Número do artigo como se escreve. Artigo com letra é guardado com casa decimal: 90.1 é o art. 90-A. */
export const ordinal = (n: number): string => {
  if (ehTransitorio(n)) return `${ordinal(n - TRANSITORIAS)} das DT`
  const letra = Math.round((n % 1) * 10)
  return letra ? `${Math.floor(n)}-${String.fromCharCode(64 + letra)}` : n < 10 ? `${n}º` : `${n}`
}
/** Forma sem espaços nem símbolos, usada no endereço: "13", "90-A" ou "DT1". */
export const codigoDoArtigo = (n: number) => (ehTransitorio(n) ? `DT${n - TRANSITORIAS}` : ordinal(n).replace('º', ''))
/** Lê o artigo de um endereço: "13", "90-A", "90.1" ou "DT1". */
export const lerArtigo = (t: string): number => {
  const dt = /^DT(\d+)$/i.exec(t)
  if (dt) return TRANSITORIAS + Number(dt[1])
  const m = /^(\d+)-([A-Za-z])$/.exec(t)
  return m ? Number(m[1]) + (m[2].toUpperCase().charCodeAt(0) - 64) / 10 : Number(t)
}
