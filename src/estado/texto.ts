import { useSyncExternalStore } from 'react'

/** Tamanho do texto neste aparelho. Não vai para o GitHub: cada tela pede o seu. */
const CHAVE = 'trilha-12153:texto'
export const TAMANHOS = [{ valor: 1, nome: 'Normal' }, { valor: 1.12, nome: 'Grande' }, { valor: 1.25, nome: 'Maior' }, { valor: 1.4, nome: 'Máximo' }]

const ler = () => { try { return TAMANHOS.findIndex((t) => String(t.valor) === localStorage.getItem(CHAVE)) } catch { return 0 } }
let atual = Math.max(0, ler())
const ouvintes = new Set<() => void>()
const aplicar = () => document.documentElement.style.setProperty('--texto-escala', String(TAMANHOS[atual].valor))
aplicar()

export const useTamanhoTexto = () => useSyncExternalStore((f) => { ouvintes.add(f); return () => { ouvintes.delete(f) } }, () => atual)
export function mudarTamanhoTexto(i: number) {
  atual = i % TAMANHOS.length
  aplicar()
  try { localStorage.setItem(CHAVE, String(TAMANHOS[atual].valor)) } catch { /* sem gravação, vale até fechar */ }
  ouvintes.forEach((f) => f())
}
