import { codigoDoArtigo, ordinal } from '../artigos'
import type { ExercicioLacuna } from '../tipos'

export type Linha = [dispositivo: string, texto: string, distratores: string[]]
export type LinhaFixacao = [itensTrilha: number[], texto: string, distratores: string[]]

/**
 * Monta os exercícios de um artigo: primeiro a letra da lei, depois os itens de fixação.
 * O prefixo separa os ids de cada trilha; mudar um id apaga o histórico daquele exercício.
 */
export function exerciciosDoArtigo(artigo: number, literais: Linha[], fixacao: LinhaFixacao[], prefixo = ''): ExercicioLacuna[] {
  const n = codigoDoArtigo(artigo).replace('-', '').toLowerCase().padStart(2, '0')
  const rotulo = `Art. ${ordinal(artigo)}`
  return [
    ...literais.map(([disp, texto, distratores], i): ExercicioLacuna => ({
      id: `${prefixo}a${n}-l${i + 1}`, artigo, tipo: 'literal', dispositivo: disp ? `${rotulo}, ${disp}` : rotulo, texto, distratores, itensTrilha: [],
    })),
    ...fixacao.map(([itensTrilha, texto, distratores], i): ExercicioLacuna => ({
      id: `${prefixo}a${n}-f${i + 1}`, artigo, tipo: 'fixacao', dispositivo: rotulo, texto, distratores, itensTrilha,
    })),
  ]
}
