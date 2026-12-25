import { useSyncExternalStore } from 'react'

const ler = () => location.hash.slice(1) || '/'
const assinar = (f: () => void) => { addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }

export const useRota = () => useSyncExternalStore(assinar, ler)
export const irPara = (rota: string) => { location.hash = rota }
/** Troca a rota sem deixar a tela atual no histórico do botão Voltar. */
export const substituirPor = (rota: string) => { location.replace(`#${rota}`) }
