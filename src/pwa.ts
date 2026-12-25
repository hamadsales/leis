import { useSyncExternalStore } from 'react'

interface EventoInstalacao extends Event { prompt(): Promise<void> }

let evento: EventoInstalacao | null = null
let instalado = matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true
let retrato: { instalado: boolean; instalar: (() => void) | null } = { instalado, instalar: null }
const ouvintes = new Set<() => void>()
const avisar = () => {
  retrato = { instalado, instalar: evento ? () => { void evento?.prompt(); evento = null; avisar() } : null }
  ouvintes.forEach((f) => f())
}

addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); evento = e as EventoInstalacao; avisar() })
addEventListener('appinstalled', () => { instalado = true; evento = null; avisar() })

export const useInstalacao = () => useSyncExternalStore((f) => { ouvintes.add(f); return () => { ouvintes.delete(f) } }, () => retrato)

export function registrarServiceWorker() {
  if (import.meta.env.PROD && 'serviceWorker' in navigator) {
    addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => { /* sem https o app segue funcionando on-line */ }) })
  }
}
