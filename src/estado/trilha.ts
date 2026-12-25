import { useSyncExternalStore } from 'react'
import { TRILHAS, trilhaPorId, type Trilha } from '../data/trilhas'

/** Trilha aberta neste aparelho. É só navegação: o progresso de todas fica no perfil. */
const CHAVE = 'trilha-12153:aberta'
const ler = () => { try { return localStorage.getItem(CHAVE) } catch { return null } }

let aberta: Trilha = trilhaPorId(ler()) ?? TRILHAS[0]
const ouvintes = new Set<() => void>()
const assinar = (f: () => void) => { ouvintes.add(f); return () => { ouvintes.delete(f) } }

export const trilhaAberta = () => aberta
export const useTrilha = () => useSyncExternalStore(assinar, trilhaAberta)

export function abrirTrilha(t: Trilha) {
  if (t === aberta) return
  aberta = t
  try { localStorage.setItem(CHAVE, t.id) } catch { /* sem gravação, vale até fechar */ }
  ouvintes.forEach((f) => f())
}
