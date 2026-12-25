import { atualizarProgresso } from '../dominio/atualizar'
import { novoPerfil, type EstadoPerfil } from '../dominio/estado'

/** Tudo o que fica gravado no aparelho: um ou mais perfis e qual está em uso. */
export interface Banco {
  versao: 1
  ativo: string
  perfis: Record<string, EstadoPerfil>
}

export const CHAVE = 'trilha-12153'
const CHAVE_COPIA = 'trilha-12153:copia'

export const novoId = () => Math.random().toString(36).slice(2, 10)

export function bancoInicial(agora: number): Banco {
  const p = novoPerfil(novoId(), 'Estudante', 'coruja', agora)
  return { versao: 1, ativo: p.id, perfis: { [p.id]: p } }
}

const objeto = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)

/** Valida o formato e completa campos ausentes, para aceitar cópias de versões futuras ou antigas. */
export function lerPerfil(v: unknown, agora: number): EstadoPerfil | null {
  if (!objeto(v) || v.versao !== 1 || typeof v.id !== 'string' || typeof v.nome !== 'string' || typeof v.xp !== 'number') return null
  const base = novoPerfil(v.id, v.nome, 'coruja', agora)
  const campos: (keyof EstadoPerfil)[] = ['fases', 'respostas', 'revisao', 'palavras', 'conquistas', 'baus', 'sessoes', 'config', 'vidas', 'marcas', 'porAparelho']
  if (campos.some((c) => v[c] !== undefined && !objeto(v[c]))) return null
  if (v.diasDeEstudo !== undefined && !Array.isArray(v.diasDeEstudo)) return null
  const p = { ...base, ...v } as EstadoPerfil
  return atualizarProgresso({ ...p, config: { ...base.config, ...p.config } }, agora)
}

function lerBanco(texto: string | null, agora: number): Banco | null {
  if (!texto) return null
  try {
    const v: unknown = JSON.parse(texto)
    if (!objeto(v) || !objeto(v.perfis) || typeof v.ativo !== 'string') return null
    const perfis: Record<string, EstadoPerfil> = {}
    for (const [id, p] of Object.entries(v.perfis)) {
      const lido = lerPerfil(p, agora)
      if (lido) perfis[id] = lido
    }
    const ids = Object.keys(perfis)
    if (!ids.length) return null
    return { versao: 1, perfis, ativo: perfis[v.ativo] ? v.ativo : ids[0] }
  } catch {
    return null
  }
}

/** Lê o registro principal; se estiver corrompido, usa a cópia de segurança. */
export function carregar(armazem: Pick<Storage, 'getItem'>, agora: number): Banco {
  return lerBanco(armazem.getItem(CHAVE), agora) ?? lerBanco(armazem.getItem(CHAVE_COPIA), agora) ?? bancoInicial(agora)
}

export function salvar(armazem: Pick<Storage, 'getItem' | 'setItem'>, b: Banco): boolean {
  try {
    const texto = JSON.stringify(b)
    armazem.setItem(CHAVE, texto)
    armazem.setItem(CHAVE_COPIA, texto)
    return true
  } catch {
    return false
  }
}
