import { readFileSync, statSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { APK } from '../src/data/apk'
import { codigoDoArtigo, lerArtigo, ordinal } from '../src/data/artigos'
import { FASES, intervaloDeArtigos, numeroDaFase, numeroDoModulo, TRILHAS, trilhaPorId } from '../src/data/trilhas'
import { conferirEstrutura, conferirLacunas, conferirProgressao, conferirQuestoes } from '../src/data/validacao'
import { CONQUISTAS } from '../src/dominio/conquistas'
import { ITENS } from '../src/dominio/itens'

describe.each(TRILHAS.map((t) => [t.lei, t] as const))('conteúdo da %s', (_, t) => {
  it('tem os módulos, fases e artigos previstos', () => expect(conferirEstrutura(t)).toEqual([]))
  it('vincula cada questão válida a uma única fase', () => expect(conferirQuestoes(t)).toEqual([]))
  it('confere as lacunas com o texto da lei', () => expect(conferirLacunas(t)).toEqual([]))
  it('ordena as questões por artigo estudado e dificuldade', () => expect(conferirProgressao(t)).toEqual([]))
  it('conta os exercícios', () => console.log(t.lei, t.lacunas.length, 'exercícios;', t.lacunas.filter((l) => l.tipo === 'literal').length, 'literais'))
})

describe('trilhas juntas', () => {
  it('não repetem ids de fase, módulo, item nem conquista', () => {
    const unico = (ids: (string | number)[]) => expect(new Set(ids).size).toBe(ids.length)
    unico(FASES.map((f) => f.id))
    unico(TRILHAS.flatMap((t) => t.modulos.map((m) => m.id)))
    unico(CONQUISTAS.map((c) => c.id))
    expect(ITENS.size).toBe(TRILHAS.reduce((n, t) => n + t.lacunas.length + t.questoes.length - t.anuladas.length - t.foraDoRecorte.length, 0))
  })
  it('mantêm os ids que já estão no progresso salvo', () => {
    const antigos: { itens: string[]; conquistas: string[] } = JSON.parse(readFileSync('testes/ids-publicados.json', 'utf8'))
    expect(antigos.itens.filter((i) => !ITENS.has(i))).toEqual([])
    expect(antigos.conquistas.filter((c) => !CONQUISTAS.some((x) => x.id === c))).toEqual([])
  })
  it('numeram pela posição, não pelo id', () => {
    expect([1, 33, 143, 101, 178, 201, 301, 401, 454].map(numeroDaFase)).toEqual([1, 33, 1, 19, 62, 1, 1, 1, 54])
    expect([8, 110, 120].map(numeroDoModulo)).toEqual([8, 1, 11])
  })
  it('a acusação de progressão funciona', () => {
    const t = trilhaPorId('9099')!
    expect(conferirProgressao({ ...t, fases: [...t.fases].reverse() }).length).toBeGreaterThan(50)
  })
  it('escrevem e leem o artigo com letra', () => {
    expect([ordinal(7), ordinal(13), ordinal(90.1)]).toEqual(['7º', '13', '90-A'])
    expect([lerArtigo('90-A'), lerArtigo('13')]).toEqual([90.1, 13])
    expect([ordinal(1003), codigoDoArtigo(1003), codigoDoArtigo(37.1)]).toEqual(['3º das DT', 'DT3', '37-A'])
    for (const t of TRILHAS) for (const a of t.texto) expect(lerArtigo(codigoDoArtigo(a.artigo))).toBe(a.artigo)
    console.log(TRILHAS.slice(2).flatMap((t) => t.modulos.map((m) => `${m.id} ${intervaloDeArtigos(m.id)}`)).join('\n'))
    expect([119, 120].map(intervaloDeArtigos)).toEqual(['Art.\u00a088\u00a0e\u00a089', 'Arts. 3º a 19, 60 a 83, 88 e 89'])
  })
})

describe('APK', () => {
  it('é o mesmo que a página de download anuncia', () => {
    const gradle = readFileSync('android/app/build.gradle', 'utf8')
    expect(statSync(`public/${APK.arquivo}`).size).toBe(APK.bytes)
    expect(gradle).toContain(`versionName '${APK.versao}'`)
  })
})
