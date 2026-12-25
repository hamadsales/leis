import type { Documento } from '../dominio/mesclar'
import { lerPerfil } from './armazenamento'

/** Guarda o progresso em um gist secreto da conta do GitHub da própria pessoa. */
const API = 'https://api.github.com'
export const ARQUIVO = 'trilha-12153.json'
export const PAGINA_DO_TOKEN = 'https://github.com/settings/tokens/new?scopes=gist&description=Trilha%2012.153'

export type MotivoFalha = 'rede' | 'token' | 'permissao' | 'limite' | 'dados' | 'outro'
export class FalhaNuvem extends Error {
  motivo: MotivoFalha
  constructor(motivo: MotivoFalha) { super(motivo); this.motivo = motivo }
}

interface Gist { id: string; created_at: string; files: Record<string, { content?: string; truncated?: boolean } | undefined> }

async function chamar(token: string, caminho: string, metodo = 'GET', corpo?: unknown): Promise<Response> {
  let r: Response
  try {
    r = await fetch(API + caminho, {
      method: metodo, cache: 'no-store', signal: AbortSignal.timeout(20_000),
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', ...(corpo ? { 'Content-Type': 'application/json' } : {}) },
      body: corpo ? JSON.stringify(corpo) : undefined,
    })
  } catch { throw new FalhaNuvem('rede') }
  if (r.status === 401) throw new FalhaNuvem('token')
  if (r.status === 429 || (r.status === 403 && (r.headers.get('x-ratelimit-remaining') === '0' || r.headers.has('retry-after')))) throw new FalhaNuvem('limite')
  if (r.status === 403) throw new FalhaNuvem('permissao')
  if (!r.ok && r.status !== 404) throw new FalhaNuvem('outro')
  return r
}

/** Confere o token e devolve o nome da conta. */
export async function conferirToken(token: string): Promise<string> {
  const r = await chamar(token, '/user')
  if (!r.ok) throw new FalhaNuvem('token')
  const escopos = r.headers.get('x-oauth-scopes')
  // Tokens do tipo refinado não informam escopos; para eles, a primeira gravação mostra se há permissão.
  if (escopos !== null && !(token.startsWith('github_pat_') && !escopos) && !escopos.split(',').some((e) => e.trim() === 'gist')) throw new FalhaNuvem('permissao')
  return ((await r.json()) as { login: string }).login
}

/** Procura o gist do app. Se houver mais de um, todos os aparelhos ficam com o mais antigo. */
export async function procurar(token: string): Promise<string | null> {
  const achados: Gist[] = []
  for (let pagina = 1; pagina <= 30; pagina++) {
    const lista = (await (await chamar(token, `/gists?per_page=100&page=${pagina}`)).json()) as Gist[]
    achados.push(...lista.filter((g) => g.files[ARQUIVO]))
    if (lista.length < 100) break
  }
  return achados.sort((a, b) => (a.created_at + a.id < b.created_at + b.id ? -1 : 1))[0]?.id ?? null
}

export async function ler(token: string, id: string): Promise<Documento | null> {
  const r = await chamar(token, `/gists/${id}`)
  if (r.status === 404) return null
  const arquivo = ((await r.json()) as Gist).files[ARQUIVO]
  if (!arquivo) return null
  try {
    if (arquivo.truncated || !arquivo.content) throw new Error()
    const d = JSON.parse(arquivo.content) as Documento
    const perfil = lerPerfil(d.perfil, Date.now())
    if (d.versao !== 1 || !perfil || !Array.isArray(d.origens)) throw new Error()
    return { versao: 1, origens: d.origens, perfil }
  } catch { throw new FalhaNuvem('dados') } // nunca grava por cima do que não conseguiu ler
}

const arquivos = (d: Documento) => ({ [ARQUIVO]: { content: JSON.stringify(d) } })

export async function criar(token: string, d: Documento): Promise<string> {
  const r = await chamar(token, '/gists', 'POST', { public: false, description: 'Progresso do app Trilha 12.153 (não apague: seu progresso fica salvo aqui)', files: arquivos(d) })
  if (r.status === 404) throw new FalhaNuvem('permissao')
  return ((await r.json()) as Gist).id
}

export async function gravar(token: string, id: string, d: Documento): Promise<void> {
  const r = await chamar(token, `/gists/${id}`, 'PATCH', { files: arquivos(d) })
  if (r.status === 404) throw new FalhaNuvem('permissao')
}
