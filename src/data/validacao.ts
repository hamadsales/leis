import { LACUNAS_12153, respostasDe, textoCompleto, textoVisivel } from './lacunas'
import { TRILHAS, type Trilha } from './trilhas'

/** Quantidade de itens de cada fase de artigo no PDF de planejamento da Lei nº 12.153/2009. As outras trilhas não tiveram planejamento em PDF. */
export const ITENS_NA_TRILHA: Record<number, number> = {
  1: 4, 2: 11, 3: 4, 4: 3, 5: 7, 6: 2, 7: 5, 8: 3, 9: 4, 10: 5, 11: 3, 12: 5, 13: 16, 14: 4, 15: 6, 16: 7, 17: 5,
  18: 6, 19: 12, 20: 3, 21: 2, 22: 2, 23: 3, 24: 2, 25: 2, 26: 2, 27: 3, 28: 2,
}

const sequencia = (de: number, ate: number) => Array.from({ length: ate - de + 1 }, (_, i) => de + i)

/** O que cada trilha precisa ter. Serve de trava: se um arquivo de dados perder algo, o teste acusa. */
export const ESPERADO: Record<string, { modulos: number; fases: number; artigos: number[]; deQuestoes: number; questoes: number }> = {
  12153: { modulos: 8, fases: 33, artigos: sequencia(1, 28), deQuestoes: 5, questoes: 68 },
  9099: { modulos: 11, fases: 62, artigos: [...sequencia(3, 12), 12.1, ...sequencia(13, 19), ...sequencia(60, 83), 88, 89], deQuestoes: 18, questoes: 72 },
  1111: { modulos: 8, fases: 66, artigos: [...sequencia(1, 37), 37.1, 37.2, ...sequencia(38, 51), ...sequencia(1001, 1003)], deQuestoes: 10, questoes: 25 },
  963: { modulos: 7, fases: 59, artigos: sequencia(1, 43), deQuestoes: 16, questoes: 44 },
  850: { modulos: 7, fases: 54, artigos: sequencia(1, 40), deQuestoes: 14, questoes: 42 },
}

const escapar = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** Cada questão do caderno deve estar em exatamente uma fase; as anuladas e as fora do recorte, em nenhuma. */
export function conferirQuestoes(t: Trilha): string[] {
  const erros: string[] = []
  const { questoes: total } = ESPERADO[t.id]
  const fasesPorQuestao = new Map<number, number[]>()
  for (const f of t.fases) {
    if (f.tipo !== 'questoes') continue
    for (const q of f.questoes) fasesPorQuestao.set(q, [...(fasesPorQuestao.get(q) ?? []), f.id])
  }
  for (const n of sequencia(1, total)) {
    const onde = fasesPorQuestao.get(n) ?? []
    const anulada = t.anuladas.includes(n)
    if (onde.length !== (anulada || t.foraDoRecorte.includes(n) ? 0 : 1)) erros.push(`Questão ${n} está em ${onde.length} fases`)
    const q = t.questoes.find((x) => x.numero === n)
    if (!q) { erros.push(`Questão ${n} ausente do banco`); continue }
    if (anulada) { if (t.gabarito[n]) erros.push(`Questão ${n} é anulada e tem gabarito`); continue }
    if (!q.alternativas.some((a) => a.letra === t.gabarito[n])) erros.push(`Questão ${n} sem gabarito válido`)
    if (t.foraDoRecorte.includes(n)) continue
    if (!t.comentarios[n]) erros.push(`Questão ${n} sem explicação`)
    else for (const a of t.comentarios[n].artigos) if (!t.texto.some((x) => x.artigo === a)) erros.push(`Questão ${n} cita o art. ${a}, que não está na trilha`)
  }
  for (const n of fasesPorQuestao.keys()) if (n < 1 || n > total) erros.push(`Questão ${n} fora do caderno`)
  if (t.questoes.length !== total) erros.push(`O banco tem ${t.questoes.length} questões`)
  return erros
}

export function conferirEstrutura(t: Trilha): string[] {
  const erros: string[] = []
  const x = ESPERADO[t.id]
  const naFaixa = (ids: number[], total: number) => new Set(ids).size === total && ids.length === total && ids.every((id) => id > t.base && id < t.base + 100)
  if (!naFaixa(t.modulos.map((m) => m.id), x.modulos)) erros.push(`${t.modulos.length} módulos`)
  if (!naFaixa(t.fases.map((f) => f.id), x.fases)) erros.push(`${t.fases.length} fases`)
  if (t.fases.filter((f, i) => f.modulo !== t.fases[i - 1]?.modulo).map((f) => f.modulo).join() !== t.modulos.map((m) => m.id).join()) erros.push('Módulos fora de ordem')
  const artigos = t.fases.flatMap((f) => (f.tipo === 'artigo' ? [f.artigo] : []))
  if (artigos.join() !== x.artigos.join()) erros.push('Artigos incompletos')
  if (t.texto.map((a) => a.artigo).join() !== x.artigos.join()) erros.push('Texto da lei incompleto')
  if (t.fases.length - artigos.length !== x.deQuestoes) erros.push(`Deveria haver ${x.deQuestoes} fases de questões`)
  for (const f of t.fases) if (!t.dicas[f.id]?.length) erros.push(`Fase ${f.id} sem dica`)
  return erros
}

const NIVEIS = ['Fácil', 'Médio', 'Difícil']

/** Nas fases com nível, a questão só cobra artigo já estudado e a dificuldade não cai dentro do módulo. */
export function conferirProgressao(t: Trilha): string[] {
  const erros: string[] = []
  const estudados = new Set<number>()
  let anterior = { modulo: 0, nivel: 0 }
  for (const f of t.fases) {
    if (f.tipo === 'artigo') { estudados.add(f.artigo); continue }
    if (!f.nivel) continue
    for (const q of f.questoes) for (const a of t.comentarios[q].artigos) if (!estudados.has(a)) erros.push(`Questão ${q} cobra o art. ${a} antes de ele ser estudado`)
    const nivel = NIVEIS.indexOf(f.nivel)
    if (f.modulo === anterior.modulo && nivel < anterior.nivel) erros.push(`Fase ${f.id} é mais fácil que a anterior`)
    anterior = { modulo: f.modulo, nivel }
  }
  return erros
}

/** Conferência das lacunas: letra da lei, cobertura do planejamento e ausência de ambiguidade. */
export function conferirLacunas(t: Trilha): string[] {
  const erros: string[] = []
  const ids = new Set<string>()
  for (const e of t.lacunas) {
    if (ids.has(e.id)) erros.push(`${e.id}: id repetido`)
    ids.add(e.id)
    const respostas = respostasDe(e)
    if (!respostas.length) erros.push(`${e.id}: sem lacuna`)
    if (e.distratores.length < 3) erros.push(`${e.id}: menos de 3 distratores`)
    const opcoes = [...respostas, ...e.distratores]
    if (new Set(opcoes).size !== opcoes.length) erros.push(`${e.id}: opção repetida`)
    for (const r of respostas) {
      const re = new RegExp(`(?<![\\p{L}\\d])${escapar(r)}(?![\\p{L}\\d])`, 'iu')
      if (re.test(textoVisivel(e))) erros.push(`${e.id}: "${r}" aparece no texto visível`)
      if (re.test(e.dispositivo)) erros.push(`${e.id}: "${r}" aparece no título`)
    }
    if (e.tipo === 'literal') {
      const oficial = t.texto.find((a) => a.artigo === e.artigo)!.dispositivos.join(' ')
      for (const p of textoCompleto(e).split('\n')) if (!oficial.includes(p)) erros.push(`${e.id}: difere da lei → ${p}`)
    }
  }
  for (const { artigo } of t.texto) {
    for (const tipo of ['literal', 'fixacao'] as const) if (!t.lacunas.some((e) => e.artigo === artigo && e.tipo === tipo)) erros.push(`Art. ${artigo}: sem exercício ${tipo}`)
  }
  if (t.id === '12153') for (const [art, total] of Object.entries(ITENS_NA_TRILHA)) {
    const usados = LACUNAS_12153.filter((e) => e.artigo === +art).flatMap((e) => e.itensTrilha).sort((a, b) => a - b)
    if (usados.join() !== sequencia(1, total).join()) erros.push(`Art. ${art}: itens da trilha ${usados}`)
  }
  return erros
}

export const conferirTudo = () => TRILHAS.flatMap((t) => [conferirEstrutura(t), conferirQuestoes(t), conferirProgressao(t), conferirLacunas(t)].flat().map((e) => `${t.leiCurta}: ${e}`))
