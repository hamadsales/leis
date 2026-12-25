import { describe, expect, it } from 'vitest'
import { LACUNAS } from '../src/data/lacunas'
import { conferirEstrutura, conferirLacunas, conferirQuestoes } from '../src/data/validacao'

describe('conteúdo', () => {
  it('tem 8 módulos, 33 fases, 28 artigos e 5 fases de questões', () => expect(conferirEstrutura()).toEqual([]))
  it('vincula cada uma das 68 questões a uma única fase', () => expect(conferirQuestoes()).toEqual([]))
  it('confere as lacunas com a lei e com o PDF da trilha', () => expect(conferirLacunas()).toEqual([]))
  it('conta os exercícios', () => console.log(LACUNAS.length, 'exercícios;', LACUNAS.filter((l) => l.tipo === 'literal').length, 'literais'))
})
