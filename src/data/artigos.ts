/** Número do artigo como se escreve. Artigo com letra é guardado com casa decimal: 90.1 é o art. 90-A. */
export const ordinal = (n: number) => {
  const letra = Math.round((n % 1) * 10)
  return letra ? `${Math.floor(n)}-${String.fromCharCode(64 + letra)}` : n < 10 ? `${n}º` : `${n}`
}
/** Lê o artigo de um endereço: "13", "90-A" ou "90.1". */
export const lerArtigo = (t: string): number => {
  const m = /^(\d+)-([A-Za-z])$/.exec(t)
  return m ? Number(m[1]) + (m[2].toUpperCase().charCodeAt(0) - 64) / 10 : Number(t)
}
