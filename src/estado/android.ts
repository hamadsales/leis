import { useSyncExternalStore } from 'react'
import { naMoldura } from '../moldura'

const guardar = (onde: () => Storage, chave: string) => { try { onde().setItem(chave, '1') } catch { /* sem gravação, vale até fechar */ } }
const tem = (onde: () => Storage, chave: string) => { try { return onde().getItem(chave) === '1' } catch { return false } }

const DENTRO = 'trilha-12153:apk'
const DISPENSADO = 'trilha-12153:apk-dispensado'

/** O navegador informa o app de origem só na primeira página aberta; por isso a resposta fica guardada na sessão. */
if (document.referrer.startsWith('android-app://io.github.hamadsales.leis')) guardar(() => sessionStorage, DENTRO)
export const noApk = tem(() => sessionStorage, DENTRO)
/** Em "Site para computador", o Chrome do Android se apresenta como Linux. */
export const ehAndroid = /Android/i.test(navigator.userAgent) || (naMoldura && /Linux/i.test(navigator.userAgent))

let dispensado = tem(() => localStorage, DISPENSADO)
const ouvintes = new Set<() => void>()
export const useConviteAndroid = () => useSyncExternalStore((f) => { ouvintes.add(f); return () => { ouvintes.delete(f) } }, () => ehAndroid && !noApk && !dispensado)
export function dispensarConvite() {
  dispensado = true
  guardar(() => localStorage, DISPENSADO)
  ouvintes.forEach((f) => f())
}
