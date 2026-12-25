import { useSyncExternalStore } from 'react'
import { iguais, mesclar, paraNuvem } from '../dominio/mesclar'
import { novoId } from './armazenamento'
import { conferirToken, criar, FalhaNuvem, gravar, ler, procurar, type MotivoFalha } from './gist'
import { assinarBanco, perfilAtual, perfilPorId, receberDaNuvem } from './loja'

/** Ligação deste aparelho com a nuvem. Fica fora do perfil: o token nunca entra na cópia nem no gist. */
interface Ligacao {
  token: string
  usuario: string
  perfil: string
  /** Identifica este aparelho na soma do XP. */
  aparelho: string
  gist: string | null
  primeira: boolean
  ultima: number | null
}
export interface Situacao {
  ligada: boolean
  usuario: string
  perfil: string | null
  ultima: number | null
  andando: boolean
  /** Há mudanças deste aparelho que ainda não chegaram ao GitHub. */
  pendente: boolean
  falha: MotivoFalha | null
}

const CHAVE = 'trilha-12153:nuvem'
/** Grava logo depois de cada mudança, sem passar do limite de gravações por hora do GitHub. */
const ESPERA = 2_000
const INTERVALO = 10_000
const PAUSA_NO_LIMITE = 120_000
const RONDA = 120_000

function lerLigacao(): Ligacao | null {
  try { return JSON.parse(localStorage.getItem(CHAVE) ?? 'null') as Ligacao | null } catch { return null }
}
let andando = false
let falha: MotivoFalha | null = null
// Até a primeira conferência não dá para afirmar que está tudo salvo.
let pendente = true
let mudancas = 0
let situacao: Situacao = retrato()
const ouvintes = new Set<() => void>()

function retrato(): Situacao {
  const n = lerLigacao()
  const ligada = Boolean(n?.token)
  return { ligada, usuario: n?.usuario ?? '', perfil: ligada ? n!.perfil : null, ultima: n?.ultima ?? null, andando, pendente, falha }
}
const avisar = () => { situacao = retrato(); ouvintes.forEach((f) => f()) }
const guardar = (n: Ligacao) => { localStorage.setItem(CHAVE, JSON.stringify(n)); avisar() }
const mudar = (c: Partial<Ligacao>) => { const n = lerLigacao(); if (n) guardar({ ...n, ...c }) }

export const useSincronizacao = () => useSyncExternalStore((f) => { ouvintes.add(f); return () => { ouvintes.delete(f) } }, () => situacao)

const atividadeAberta = () => /^#\/atividade\/(.+)/.exec(location.hash)?.[1] ?? null

async function rodada(): Promise<void> {
  const n = lerLigacao()
  if (!n?.token) return
  if (!perfilPorId(n.perfil)) return desligar()
  let id = n.gist ?? await procurar(n.token)
  let doc = id ? await ler(n.token, id) : null
  if (!doc && n.gist) { id = await procurar(n.token); doc = id ? await ler(n.token, id) : null } // o gist foi apagado
  // Daqui até a gravação local não há espera: respostas dadas durante a leitura entram na junção.
  const atual = perfilPorId(n.perfil)
  if (!atual || lerLigacao()?.token !== n.token) return
  const junto = doc ? mesclar(atual, doc, n.aparelho, Date.now(), { primeira: n.primeira, aberta: atividadeAberta() }) : { ...atual, porAparelho: atual.porAparelho ?? {} }
  if (!iguais(junto, atual)) receberDaNuvem(junto)
  const lidas = mudancas
  mudar({ gist: id, primeira: n.primeira && !doc })
  const novo = paraNuvem(junto, n.aparelho, doc?.origens)
  if (!doc || !id) {
    const criado = await criar(n.token, novo)
    // Outro aparelho pode ter criado o seu ao mesmo tempo: todos adotam o mais antigo.
    const eleito = await procurar(n.token) ?? criado
    mudar({ gist: eleito, primeira: eleito !== criado })
    if (eleito !== criado) return rodada()
  } else if (!iguais(novo, doc)) await gravar(n.token, id, novo)
  // Só conta como salvo depois que o GitHub confirmou, e se nada mudou no meio do caminho.
  pendente = mudancas !== lidas
  mudar({ ultima: Date.now() })
}

let relogio: ReturnType<typeof setTimeout> | undefined
let repetir = false
let inicio = 0
/** Sincroniza agora. Chamadas durante uma sincronização viram uma nova ao final dela. */
export async function sincronizar(): Promise<void> {
  if (!lerLigacao()?.token) return
  if (andando) { repetir = true; return }
  clearTimeout(relogio)
  relogio = undefined
  andando = true
  inicio = Date.now()
  avisar()
  try {
    // Uma aba por vez, para duas abas não disputarem a gravação.
    await (navigator.locks ? navigator.locks.request('trilha-12153-nuvem', rodada) : rodada())
    falha = null
  } catch (e) {
    falha = e instanceof FalhaNuvem ? e.motivo : 'outro'
    pendente = true
  } finally {
    andando = false
    avisar()
  }
  if (repetir) { repetir = false; agendar() }
}

function agendar() {
  if (relogio !== undefined) return
  const pausa = falha === 'limite' ? PAUSA_NO_LIMITE : INTERVALO
  relogio = setTimeout(() => void sincronizar(), Math.max(ESPERA, inicio + pausa - Date.now()))
}

/** Liga o perfil em uso à conta do GitHub. Lança FalhaNuvem se o token não servir. */
export async function ligar(token: string): Promise<void> {
  const usuario = await conferirToken(token)
  const p = perfilAtual()
  const antiga = lerLigacao()
  // Religar o mesmo progresso mantém a identidade; perfil novo, zerado ou restaurado ganha outra.
  const aparelho = antiga?.perfil === p.id && antiga.usuario === usuario && p.porAparelho ? antiga.aparelho : novoId()
  guardar({ token, usuario, perfil: p.id, aparelho, gist: null, primeira: true, ultima: null })
  // Pede ao navegador para não descartar os dados do app quando faltar espaço.
  void navigator.storage?.persist?.().catch(() => false)
  await sincronizar()
  if (falha === 'permissao' || falha === 'token') { const motivo = falha; desligar(); throw new FalhaNuvem(motivo) }
}

/** Esquece o token neste aparelho. O progresso continua aqui e na nuvem. */
export function desligar() {
  clearTimeout(relogio)
  relogio = undefined
  falha = null
  pendente = true
  mudar({ token: '', gist: null })
}

export function iniciarSincronizacao() {
  void sincronizar()
  let anterior = situacao.perfil ? perfilPorId(situacao.perfil) : undefined
  assinarBanco((daNuvem) => {
    const p = situacao.perfil ? perfilPorId(situacao.perfil) : undefined
    if (situacao.perfil && !p) return desligar()
    if (p !== anterior && !daNuvem) { mudancas++; if (!pendente) { pendente = true; avisar() } agendar() }
    anterior = p
  })
  document.addEventListener('visibilitychange', () => {
    void sincronizar()
  })
  addEventListener('online', () => void sincronizar())
  addEventListener('storage', (ev) => { if (ev.key === CHAVE) avisar() })
  setInterval(() => { if (document.visibilityState === 'visible') void sincronizar() }, RONDA)
}
