import { aplicarConquistas } from './conquistas'
import type { Contribuicao, EstadoPerfil, Marcas, RegistroResposta, Sessao } from './estado'
import { ITENS } from './itens'

/** O que fica guardado na nuvem. `origens` são os perfis locais que já se juntaram a este progresso. */
export interface Documento {
  versao: 1
  origens: string[]
  perfil: EstadoPerfil
}

/** Texto com as chaves em ordem, para comparar conteúdo sem depender da ordem de criação. */
export const estavel = (v: unknown): string => JSON.stringify(v, (_, x: unknown) =>
  typeof x === 'object' && x !== null && !Array.isArray(x) ? Object.fromEntries(Object.entries(x).sort(([a], [b]) => (a < b ? -1 : 1))) : x)
export const iguais = (a: unknown, b: unknown) => estavel(a) === estavel(b)

/** Anota a hora de cada parte que mudou entre dois estados. */
export function carimbar(antes: EstadoPerfil, depois: EstadoPerfil, agora: number): EstadoPerfil {
  const m: Marcas = { ...depois.marcas }
  if (antes.vidas !== depois.vidas) m.vidas = agora
  if (antes.config !== depois.config) m.config = agora
  if (antes.nome !== depois.nome || antes.avatar !== depois.avatar) m.nome = agora
  if (antes.sessoes !== depois.sessoes) {
    const s = { ...m.sessoes }
    for (const k of new Set([...Object.keys(antes.sessoes), ...Object.keys(depois.sessoes)])) if (antes.sessoes[k] !== depois.sessoes[k]) s[k] = agora
    m.sessoes = s
  }
  return { ...depois, marcas: m }
}

const NADA: Contribuicao = { xp: 0, revisoes: 0 }
const semEste = (c: Record<string, Contribuicao> | undefined, eu: string) => Object.fromEntries(Object.entries(c ?? {}).filter(([k]) => k !== eu))
const somar = (c: Record<string, Contribuicao>): Contribuicao => Object.values(c).reduce((a, x) => ({ xp: a.xp + x.xp, revisoes: a.revisoes + x.revisoes }), NADA)
const maiorDos = (a: Contribuicao = NADA, b: Contribuicao = NADA): Contribuicao => ({ xp: Math.max(a.xp, b.xp), revisoes: Math.max(a.revisoes, b.revisoes) })

/** O que foi ganho neste aparelho: o total menos o que veio dos outros. */
function propria(e: EstadoPerfil, eu: string): Contribuicao {
  const outros = somar(semEste(e.porAparelho, eu))
  return { xp: Math.max(0, e.xp - outros.xp), revisoes: Math.max(0, e.revisoesCertas - outros.revisoes) }
}

/** Prepara o perfil para a nuvem: sem foto, sem ajustes do aparelho e sem telas de resumo. */
export function paraNuvem(e: EstadoPerfil, eu: string, origens: string[] = []): Documento {
  return {
    versao: 1,
    origens: [...new Set([...origens, e.id])].sort(),
    perfil: {
      ...e, id: 'nuvem',
      avatar: e.avatar.startsWith('data:') ? 'coruja' : e.avatar,
      config: { ...e.config, sons: true, animacoes: true },
      sessoes: Object.fromEntries(Object.entries(e.sessoes).filter(([, s]) => !s.resumo)),
      porAparelho: { ...semEste(e.porAparelho, eu), [eu]: propria(e, eu) },
    },
  }
}

function unir<T>(a: Record<string, T>, b: Record<string, T>, escolher: (a: T, b: T) => T): Record<string, T> {
  const r = { ...a }
  for (const [k, v] of Object.entries(b)) r[k] = k in a ? escolher(a[k], v) : v
  return r
}
const menor = (a: number, b: number) => Math.min(a, b)
const menorNaoNulo = (a: number | null, b: number | null) => (a === null ? b : b === null ? a : Math.min(a, b))
const resposta = (a: RegistroResposta, b: RegistroResposta): RegistroResposta => ({ ...(a.em > b.em ? a : b), tentativas: Math.max(a.tentativas, b.tentativas), acertos: Math.max(a.acertos, b.acertos) })

function juntarSessoes(local: EstadoPerfil, remoto: EstadoPerfil, aberta: string | null) {
  const sessoes: Record<string, Sessao> = {}
  const marcas: Record<string, number> = {}
  const [ml, mr] = [local.marcas?.sessoes ?? {}, remoto.marcas?.sessoes ?? {}]
  for (const k of new Set([...Object.keys(local.sessoes), ...Object.keys(remoto.sessoes), ...Object.keys(ml), ...Object.keys(mr)])) {
    const [l, r] = [local.sessoes[k], remoto.sessoes[k]]
    const [tl, tr] = [ml[k] ?? 0, mr[k] ?? 0]
    // A atividade que está na tela não é trocada debaixo da pessoa.
    const ficaLocal = tl > tr || (k === aberta && l !== undefined) || (tl === tr && l?.resumo)
    const s = ficaLocal ? l : r
    const t = ficaLocal && tr > tl ? tr + 1 : Math.max(tl, tr)
    if (t) marcas[k] = t
    if (s && s.fila.every((id) => ITENS.has(id))) sessoes[k] = s
  }
  return { sessoes, marcas }
}

/**
 * Junta o progresso deste aparelho com o da nuvem. Repetir a junção não muda o resultado,
 * então uma gravação que falhou ou foi atropelada se conserta na sincronização seguinte.
 */
export function mesclar(local: EstadoPerfil, doc: Documento, eu: string, agora: number, op: { primeira?: boolean; aberta?: string | null } = {}): EstadoPerfil {
  const remoto = doc.perfil
  const [gl, gr] = [local.geracao ?? 0, remoto.geracao ?? 0]
  const pessoais = (e: EstadoPerfil): EstadoPerfil => ({
    ...e, id: local.id,
    avatar: local.avatar.startsWith('data:') ? local.avatar : e.avatar,
    config: { ...e.config, sons: local.config.sons, animacoes: local.config.animacoes },
  })
  // Ao conectar, nada é descartado: as gerações se igualam e os dois lados se somam.
  if (!op.primeira && gl > gr) return local
  if (!op.primeira && gr > gl) return pessoais({ ...remoto, porAparelho: semEste(remoto.porAparelho, eu) })

  const minha = propria(local, eu)
  const nuvem = somar(remoto.porAparelho ?? {})
  // Um perfil que chegou aqui por cópia do mesmo perfil já traz o XP da nuvem.
  const copia = op.primeira && doc.origens.includes(local.id) && !remoto.porAparelho?.[eu]
  const ganha = copia ? { xp: Math.max(0, minha.xp - nuvem.xp), revisoes: Math.max(0, minha.revisoes - nuvem.revisoes) } : minha
  const outros = unir(semEste(local.porAparelho, eu), semEste(remoto.porAparelho, eu), maiorDos)
  const total = somar({ ...outros, [eu]: maiorDos(ganha, remoto.porAparelho?.[eu]) })

  const recente = (campo: 'vidas' | 'config' | 'nome') => ((local.marcas?.[campo] ?? 0) > (remoto.marcas?.[campo] ?? 0) ? local : remoto)
  const s = juntarSessoes(local, remoto, op.aberta ?? null)
  const fases = unir(local.fases, remoto.fases, (a, b) => ({
    concluidaEm: menorNaoNulo(a.concluidaEm, b.concluidaEm), melhorPercentual: Math.max(a.melhorPercentual, b.melhorPercentual),
    tentativas: Math.max(a.tentativas, b.tentativas), ultimaEm: Math.max(a.ultimaEm, b.ultimaEm),
  }))
  // Fase concluída em outro aparelho: o que ficou aberto aqui vira treino, para não pagar o bônus de novo.
  for (const [k, x] of Object.entries(s.sessoes)) if (x.modo === 'fase' && !x.resumo && x.fase !== null && fases[x.fase]?.concluidaEm) s.sessoes[k] = { ...x, modo: 'treino' }

  const marcas: Marcas = { sessoes: s.marcas }
  for (const c of ['vidas', 'config', 'nome'] as const) { const t = Math.max(local.marcas?.[c] ?? 0, remoto.marcas?.[c] ?? 0); if (t) marcas[c] = t }

  return aplicarConquistas(pessoais({
    ...local,
    nome: recente('nome').nome, avatar: recente('nome').avatar, config: recente('config').config, vidas: recente('vidas').vidas,
    criadoEm: Math.min(local.criadoEm, remoto.criadoEm),
    xp: total.xp, revisoesCertas: total.revisoes, porAparelho: outros, marcas, geracao: gr || undefined,
    diasDeEstudo: [...new Set([...local.diasDeEstudo, ...remoto.diasDeEstudo])].sort(),
    fases, sessoes: s.sessoes,
    respostas: unir(local.respostas, remoto.respostas, resposta),
    revisao: unir(local.revisao, remoto.revisao, (a, b) => (a.ultimaEm > b.ultimaEm ? a : b)),
    palavras: unir(local.palavras, remoto.palavras, (a, b) => (a.erros - b.erros || a.acertosSeguidos - b.acertosSeguidos || a.em - b.em) > 0 ? a : b),
    conquistas: unir(local.conquistas, remoto.conquistas, menor),
    baus: unir(local.baus, remoto.baus, menor),
  }), agora)
}
