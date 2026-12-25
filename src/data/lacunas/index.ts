import type { ExercicioLacuna } from '../tipos'
import { ARTIGOS_01_A_08 } from './artigos01a08'
import { ARTIGOS_09_A_17 } from './artigos09a17'
import { ARTIGOS_18_A_28 } from './artigos18a28'

export const LACUNAS_12153: ExercicioLacuna[] = [...ARTIGOS_01_A_08, ...ARTIGOS_09_A_17, ...ARTIGOS_18_A_28]

const MARCA = /\[\[(.+?)\]\]/g

export const respostasDe = (e: ExercicioLacuna) => [...e.texto.matchAll(MARCA)].map((m) => m[1])
export const textoCompleto = (e: ExercicioLacuna) => e.texto.replace(MARCA, '$1')
export const textoVisivel = (e: ExercicioLacuna) => e.texto.replace(MARCA, '____')

export type Trecho = { tipo: 'texto'; valor: string } | { tipo: 'lacuna'; indice: number }

/** Divide o texto em parágrafos com trechos fixos e lacunas, sem carregar as respostas. */
export function paragrafosDe(e: ExercicioLacuna): Trecho[][] {
  let indice = 0
  return e.texto.split('\n').map((p) =>
    p.split(/(\[\[.+?\]\])/).filter(Boolean).map((t): Trecho =>
      t.startsWith('[[') ? { tipo: 'lacuna', indice: indice++ } : { tipo: 'texto', valor: t }),
  )
}
