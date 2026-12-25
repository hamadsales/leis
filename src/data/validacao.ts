import { COMENTARIOS } from './comentarios'
import { FASES } from './fases'
import gabarito from './gabarito.json'
import { LACUNAS, respostasDe, textoCompleto, textoVisivel } from './lacunas'
import lei from './lei.json'
import { MODULOS } from './modulos'
import questoes from './questoes.json'

/** Quantidade de itens de cada fase de artigo no PDF de planejamento. */
export const ITENS_NA_TRILHA: Record<number, number> = {
  1: 4, 2: 11, 3: 4, 4: 3, 5: 7, 6: 2, 7: 5, 8: 3, 9: 4, 10: 5, 11: 3, 12: 5, 13: 16, 14: 4, 15: 6, 16: 7, 17: 5,
  18: 6, 19: 12, 20: 3, 21: 2, 22: 2, 23: 3, 24: 2, 25: 2, 26: 2, 27: 3, 28: 2,
}

const escapar = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** Conferência das questões: cada uma das 68 deve estar em exatamente uma fase. */
export function conferirQuestoes(): string[] {
  const erros: string[] = []
  const fasesPorQuestao = new Map<number, number[]>()
  for (const f of FASES) {
    if (f.tipo !== 'questoes') continue
    for (const q of f.questoes) fasesPorQuestao.set(q, [...(fasesPorQuestao.get(q) ?? []), f.id])
  }
  for (let n = 1; n <= 68; n++) {
    const onde = fasesPorQuestao.get(n) ?? []
    if (onde.length !== 1) erros.push(`Questão ${n} está em ${onde.length} fases`)
    const q = questoes.find((x) => x.numero === n)
    if (!q) { erros.push(`Questão ${n} ausente do banco`); continue }
    const resposta = (gabarito as Record<string, string>)[n]
    if (!q.alternativas.some((a) => a.letra === resposta)) erros.push(`Questão ${n} sem gabarito válido`)
    if (!COMENTARIOS[n]) erros.push(`Questão ${n} sem explicação`)
  }
  for (const n of fasesPorQuestao.keys()) if (n < 1 || n > 68) erros.push(`Questão ${n} fora do caderno`)
  if (questoes.length !== 68) erros.push(`O banco tem ${questoes.length} questões`)
  return erros
}

export function conferirEstrutura(): string[] {
  const erros: string[] = []
  if (MODULOS.length !== 8) erros.push(`${MODULOS.length} módulos`)
  if (FASES.map((f) => f.id).join() !== Array.from({ length: 33 }, (_, i) => i + 1).join()) erros.push('Fases fora de ordem')
  const artigos = FASES.flatMap((f) => (f.tipo === 'artigo' ? [f.artigo] : []))
  if (artigos.join() !== Array.from({ length: 28 }, (_, i) => i + 1).join()) erros.push('Artigos incompletos')
  if (FASES.filter((f) => f.tipo === 'questoes').length !== 5) erros.push('Deveria haver 5 fases de questões')
  return erros
}

/** Conferência das lacunas: letra da lei, cobertura da trilha e ausência de ambiguidade. */
export function conferirLacunas(): string[] {
  const erros: string[] = []
  const ids = new Set<string>()
  for (const e of LACUNAS) {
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
      const oficial = lei.find((a) => a.artigo === e.artigo)!.dispositivos.join(' ')
      for (const p of textoCompleto(e).split('\n')) if (!oficial.includes(p)) erros.push(`${e.id}: difere da lei → ${p}`)
    }
  }
  for (const [art, total] of Object.entries(ITENS_NA_TRILHA)) {
    const usados = LACUNAS.filter((e) => e.artigo === +art).flatMap((e) => e.itensTrilha).sort((a, b) => a - b)
    if (usados.join() !== Array.from({ length: total }, (_, i) => i + 1).join()) erros.push(`Art. ${art}: itens da trilha ${usados}`)
    if (!LACUNAS.some((e) => e.artigo === +art && e.tipo === 'literal')) erros.push(`Art. ${art}: sem exercício literal`)
  }
  return erros
}
