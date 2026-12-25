import type { ExercicioLacuna } from '../tipos'

type Linha = [dispositivo: string, texto: string, distratores: string[]]
type LinhaFixacao = [itensTrilha: number[], texto: string, distratores: string[]]

/** Monta os exercícios de um artigo: primeiro a letra da lei, depois os itens da trilha. */
export function exerciciosDoArtigo(artigo: number, literais: Linha[], fixacao: LinhaFixacao[]): ExercicioLacuna[] {
  const n = String(artigo).padStart(2, '0')
  const rotulo = `Art. ${artigo < 10 ? `${artigo}º` : artigo}`
  return [
    ...literais.map(([disp, texto, distratores], i): ExercicioLacuna => ({
      id: `a${n}-l${i + 1}`, artigo, tipo: 'literal', dispositivo: disp ? `${rotulo}, ${disp}` : rotulo, texto, distratores, itensTrilha: [],
    })),
    ...fixacao.map(([itensTrilha, texto, distratores], i): ExercicioLacuna => ({
      id: `a${n}-f${i + 1}`, artigo, tipo: 'fixacao', dispositivo: rotulo, texto, distratores, itensTrilha,
    })),
  ]
}
