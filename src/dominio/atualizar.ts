import { FASES, TRILHAS } from '../data/trilhas'
import { aplicarConquistas } from './conquistas'
import type { EstadoPerfil } from './estado'
import { ITENS } from './itens'

/**
 * Adapta o progresso salvo quando uma trilha muda de divisão: descarta atividades abertas de
 * conteúdo que saiu e dá por concluídas as fases feitas só de questões já concluídas antes.
 */
export function atualizarProgresso(e: EstadoPerfil, agora: number): EstadoPerfil {
  const sessoes = Object.entries(e.sessoes).filter(([, s]) =>
    (s.fase === null || FASES.some((f) => f.id === s.fase)) && [...s.fila, ...s.resolvidos, ...s.errados].every((id) => ITENS.has(id)))
  if (sessoes.length < Object.keys(e.sessoes).length) e = { ...e, sessoes: Object.fromEntries(sessoes) }

  const novas: EstadoPerfil['fases'] = {}
  for (const t of TRILHAS) {
    const feitas = Object.entries(t.antigas ?? {}).filter(([id]) => e.fases[+id]?.concluidaEm)
    if (!feitas.length) continue
    for (const f of t.fases) {
      if (f.tipo !== 'questoes' || e.fases[f.id]?.concluidaEm) continue
      const origem = feitas.filter(([, qs]) => qs.some((q) => f.questoes.includes(q)))
      if (!f.questoes.every((q) => origem.some(([, qs]) => qs.includes(q)))) continue
      const ps = origem.map(([id]) => e.fases[+id])
      novas[f.id] = {
        concluidaEm: Math.max(...ps.map((p) => p.concluidaEm!)), melhorPercentual: Math.min(...ps.map((p) => p.melhorPercentual)),
        tentativas: 1, ultimaEm: Math.max(...ps.map((p) => p.ultimaEm)),
      }
    }
  }
  return Object.keys(novas).length ? aplicarConquistas({ ...e, fases: { ...e.fases, ...novas } }, agora) : e
}
