import { useEffect, useState, useSyncExternalStore } from 'react'
import { atualizarVidas } from '../dominio/vidas'
import type { EstadoPerfil } from '../dominio/estado'
import { CHAVE, carregar, novoId, salvar, type Banco } from './armazenamento'
import { novoPerfil } from '../dominio/estado'

let banco: Banco = carregar(localStorage, Date.now())
let gravando = salvar(localStorage, banco)
const ouvintes = new Set<() => void>()

function publicar(b: Banco, gravar = true) {
  banco = b
  if (gravar) gravando = salvar(localStorage, b)
  ouvintes.forEach((f) => f())
}

// Outra aba do mesmo navegador gravou: adota o estado mais recente.
addEventListener('storage', (ev) => {
  if (ev.key === CHAVE && ev.newValue) publicar(carregar(localStorage, Date.now()), false)
})
// Pede ao navegador que não apague os dados sob pressão de espaço.
void navigator.storage?.persist?.().catch(() => false)

const assinar = (f: () => void) => { ouvintes.add(f); return () => { ouvintes.delete(f) } }

export const useBanco = () => useSyncExternalStore(assinar, () => banco)
export const usePerfil = (): EstadoPerfil => { const b = useBanco(); return b.perfis[b.ativo] }
export const armazenamentoOk = () => gravando
export const perfilAtual = () => banco.perfis[banco.ativo]

/** Aplica uma função pura do domínio ao perfil ativo e grava na hora. */
export function agir(f: (e: EstadoPerfil, agora: number) => EstadoPerfil) {
  const agora = Date.now()
  const antes = perfilAtual()
  const depois = f(antes, agora)
  if (depois !== antes) publicar({ ...banco, perfis: { ...banco.perfis, [banco.ativo]: depois } })
}

export const trocarPerfil = (id: string) => { if (banco.perfis[id]) publicar({ ...banco, ativo: id }) }

export function criarPerfil(nome: string, avatar: string) {
  const p = novoPerfil(novoId(), nome, avatar, Date.now())
  publicar({ ...banco, ativo: p.id, perfis: { ...banco.perfis, [p.id]: p } })
}

export function removerPerfil(id: string) {
  const { [id]: _, ...perfis } = banco.perfis
  const ids = Object.keys(perfis)
  if (ids.length) publicar({ ...banco, perfis, ativo: banco.ativo === id ? ids[0] : banco.ativo })
}

export function zerarProgresso() {
  agir((e, agora) => ({ ...novoPerfil(e.id, e.nome, e.avatar, agora), config: e.config }))
}

export function importarPerfil(p: EstadoPerfil) {
  publicar({ ...banco, ativo: p.id, perfis: { ...banco.perfis, [p.id]: p } })
}

/** Relógio para contagens regressivas e recargas na tela. */
export function useAgora(intervalo = 1000): number {
  const [agora, definir] = useState(Date.now)
  useEffect(() => {
    const t = setInterval(() => definir(Date.now()), intervalo)
    return () => clearInterval(t)
  }, [intervalo])
  return agora
}

export function useVidas() {
  const p = usePerfil()
  const agora = useAgora()
  // O relógio do gancho pode estar até um segundo atrás da última gravação.
  return atualizarVidas(p.vidas, Math.max(agora, p.vidas.recargaDesde ?? 0))
}
