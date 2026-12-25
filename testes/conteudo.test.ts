import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { lerArtigo, ordinal } from '../src/data/artigos'
import { FASES, intervaloDeArtigos, TRILHAS } from '../src/data/trilhas'
import { conferirEstrutura, conferirLacunas, conferirQuestoes } from '../src/data/validacao'
import { CONQUISTAS } from '../src/dominio/conquistas'
import { ITENS } from '../src/dominio/itens'

describe.each(TRILHAS.map((t) => [t.lei, t] as const))('conteúdo da %s', (_, t) => {
  it('tem os módulos, fases e artigos previstos', () => expect(conferirEstrutura(t)).toEqual([]))
  it('vincula cada questão válida a uma única fase', () => expect(conferirQuestoes(t)).toEqual([]))
  it('confere as lacunas com o texto da lei', () => expect(conferirLacunas(t)).toEqual([]))
  it('conta os exercícios', () => console.log(t.lei, t.lacunas.length, 'exercícios;', t.lacunas.filter((l) => l.tipo === 'literal').length, 'literais'))
})

describe('trilhas juntas', () => {
  it('não repetem ids de fase, módulo, item nem conquista', () => {
    const unico = (ids: (string | number)[]) => expect(new Set(ids).size).toBe(ids.length)
    unico(FASES.map((f) => f.id))
    unico(TRILHAS.flatMap((t) => t.modulos.map((m) => m.id)))
    unico(CONQUISTAS.map((c) => c.id))
    expect(ITENS.size).toBe(TRILHAS.reduce((n, t) => n + t.lacunas.length + t.questoes.length - t.anuladas.length, 0))
  })
  it('mantêm os ids que já estão no progresso salvo da primeira', () => {
    const antigos: { itens: string[]; conquistas: string[] } = JSON.parse(readFileSync('testes/ids-publicados.json', 'utf8'))
    expect(antigos.itens.filter((i) => !ITENS.has(i))).toEqual([])
    expect(antigos.conquistas.filter((c) => !CONQUISTAS.some((x) => x.id === c))).toEqual([])
  })
  it('escrevem e leem o artigo com letra', () => {
    expect([ordinal(7), ordinal(13), ordinal(90.1)]).toEqual(['7º', '13', '90-A'])
    expect([lerArtigo('90-A'), lerArtigo('13')]).toEqual([90.1, 13])
    expect(intervaloDeArtigos(107)).toBe('Art.\u00a089')
  })
})
