import type { Fase, FaseArtigo, FaseQuestoes } from '../tipos'

// Cada trilha usa uma faixa de 100 ids; o número mostrado na tela é o que passa da centena.
const art = (id: number, modulo: number, artigo: number, titulo: string, rotulo = titulo): FaseArtigo => ({
  tipo: 'artigo', id, modulo, artigo, titulo, rotulo,
})
const quest = (id: number, modulo: number, titulo: string, rotulo: string, questoes: number[]): FaseQuestoes => ({
  tipo: 'questoes', id, modulo, titulo, rotulo, questoes,
})

/** Questão anulada pela banca: fica no banco e no Registro, fora das fases. */
export const ANULADAS_9099 = [15]

export const FASES_9099: Fase[] = [
  art(101, 101, 60, 'Competência do Juizado Especial Criminal', 'Juizado Criminal'),
  art(102, 101, 61, 'Infrações de menor potencial ofensivo', 'Menor potencial'),
  art(103, 101, 62, 'Critérios do processo'),
  quest(104, 101, 'Disposições gerais', 'Disposições gerais', [1, 2, 3, 4, 6, 7, 10, 12, 13, 14, 16, 17, 18, 20]),

  art(105, 102, 63, 'Competência territorial'),
  art(106, 102, 64, 'Publicidade e horário dos atos', 'Publicidade e horário'),
  art(107, 102, 65, 'Validade dos atos e nulidades', 'Validade e nulidades'),
  art(108, 102, 66, 'Citação'),
  art(109, 102, 67, 'Intimação'),
  art(110, 102, 68, 'Advogado e defensor público'),
  quest(111, 102, 'Competência e atos processuais', 'Competência e atos', [21, 22, 24]),

  art(112, 103, 69, 'Termo circunstanciado'),
  art(113, 103, 70, 'Audiência em data próxima'),
  art(114, 103, 71, 'Falta de um dos envolvidos'),
  art(115, 103, 72, 'Audiência preliminar'),
  art(116, 103, 73, 'Conciliação e conciliadores'),
  quest(117, 103, 'Termo circunstanciado e audiência preliminar', 'Audiência preliminar', [23, 25, 26, 28, 32, 40]),

  art(118, 104, 74, 'Composição dos danos civis'),
  art(119, 104, 75, 'Representação do ofendido'),
  art(120, 104, 76, 'Transação penal'),
  quest(121, 104, 'Composição civil e transação penal', 'Composição e transação', [27, 29, 30, 31, 33, 34, 38, 39, 41, 55]),

  art(122, 105, 77, 'Denúncia e queixa orais'),
  art(123, 105, 78, 'Citação e preparação da audiência', 'Preparação da audiência'),
  art(124, 105, 79, 'Nova chance de conciliação'),
  art(125, 105, 80, 'Proibição de adiamento'),
  art(126, 105, 81, 'Audiência de instrução e julgamento', 'Instrução e julgamento'),
  art(127, 105, 82, 'Apelação'),
  art(128, 105, 83, 'Embargos de declaração'),
  quest(129, 105, 'Procedimento sumaríssimo e recursos', 'Sumaríssimo e recursos', [37, 42, 43, 44, 46, 47, 48, 49, 50, 51, 52, 53, 54, 56]),

  art(130, 106, 84, 'Pagamento da multa'),
  art(131, 106, 85, 'Multa não paga'),
  art(132, 106, 86, 'Execução das demais penas'),
  art(133, 106, 87, 'Despesas processuais'),
  art(134, 106, 88, 'Representação nas lesões corporais', 'Lesões corporais'),
  quest(135, 106, 'Representação nas lesões corporais', 'Lesões corporais', [9, 60, 72]),

  art(136, 107, 89, 'Suspensão condicional do processo', 'Suspensão do processo'),
  quest(137, 107, 'Suspensão condicional do processo', 'Suspensão do processo', [58, 61, 64, 65, 66, 67, 69, 70, 71]),

  art(138, 108, 90, 'Processos com instrução iniciada', 'Instrução já iniciada'),
  art(139, 108, 90.1, 'Justiça Militar'),
  art(140, 108, 91, 'Prazo para representar'),
  art(141, 108, 92, 'Aplicação subsidiária'),

  quest(142, 109, 'Revisão final da Lei nº 9.099/1995', 'Revisão final', [5, 8, 11, 19, 35, 36, 45, 57, 59, 62, 63, 68]),
]
