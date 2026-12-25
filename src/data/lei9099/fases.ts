import type { Fase, FaseArtigo, FaseQuestoes, Nivel } from '../tipos'

const art = (id: number, modulo: number, artigo: number, titulo: string, rotulo = titulo): FaseArtigo => ({
  tipo: 'artigo', id, modulo, artigo, titulo, rotulo,
})
const quest = (id: number, modulo: number, nivel: Nivel, titulo: string, rotulo: string, questoes: number[]): FaseQuestoes => ({
  tipo: 'questoes', id, modulo, nivel, titulo, rotulo, questoes,
})

/** Questão anulada pela banca: fica no banco e no Registro, fora das fases. */
export const ANULADAS_9099 = [15]
/** A questão 59 trata só do art. 90-A, que não faz parte do recorte. */
export const FORA_DO_RECORTE_9099 = [59]

/**
 * A ordem da lista é a ordem da trilha; o id só identifica a fase no progresso salvo.
 * Cada questão vem depois de todos os artigos que a explicação dela cita, e a
 * dificuldade não cai dentro do módulo. O teste de conteúdo confere as duas regras.
 */
export const FASES_9099: Fase[] = [
  art(143, 110, 3, 'Competência do Juizado Cível', 'Juizado Cível'),
  art(144, 110, 4, 'Foro competente'),
  art(145, 110, 5, 'O juiz e as provas'),
  art(146, 110, 6, 'Decisão justa e equânime', 'Decisão justa'),
  art(147, 110, 7, 'Conciliadores e juízes leigos', 'Conciliador e juiz leigo'),

  art(148, 111, 8, 'Quem pode ser parte'),
  art(149, 111, 9, 'Advogado e preposto'),
  art(150, 111, 10, 'Intervenção de terceiro e litisconsórcio', 'Terceiros'),
  art(151, 111, 11, 'Ministério Público'),
  art(152, 111, 12, 'Publicidade e horário noturno', 'Horário noturno'),
  art(153, 111, 12.1, 'Prazos em dias úteis', 'Dias úteis'),
  art(154, 111, 13, 'Validade dos atos'),

  art(155, 112, 14, 'O pedido'),
  art(156, 112, 15, 'Pedidos alternativos e cumulados', 'Vários pedidos'),
  art(157, 112, 16, 'Sessão de conciliação'),
  art(158, 112, 17, 'As duas partes presentes', 'Partes presentes'),
  art(159, 112, 18, 'Citação'),
  art(160, 112, 19, 'Intimações'),

  art(101, 113, 60, 'Competência do Juizado Especial Criminal', 'Juizado Criminal'),
  art(102, 113, 61, 'Infrações de menor potencial ofensivo', 'Menor potencial'),
  quest(161, 113, 'Fácil', 'Menor potencial ofensivo', 'Menor potencial', [6, 3, 1, 10, 17, 18]),
  art(103, 113, 62, 'Critérios do processo'),
  quest(162, 113, 'Fácil', 'Critérios e objetivos', 'Critérios', [4, 13, 16]),
  quest(163, 113, 'Médio', 'Menor potencial ofensivo na prática', 'Casos práticos', [14, 2, 7, 12, 20]),

  art(105, 114, 63, 'Competência territorial'),
  art(106, 114, 64, 'Publicidade e horário dos atos', 'Publicidade e horário'),
  art(107, 114, 65, 'Validade dos atos e nulidades', 'Validade e nulidades'),
  art(108, 114, 66, 'Citação'),
  art(109, 114, 67, 'Intimação'),
  art(110, 114, 68, 'Advogado e defensor público'),
  quest(164, 114, 'Fácil', 'Lugar e atos', 'Lugar e atos', [21, 19]),

  art(112, 115, 69, 'Termo circunstanciado'),
  art(113, 115, 70, 'Audiência em data próxima'),
  art(114, 115, 71, 'Falta de um dos envolvidos'),
  art(115, 115, 72, 'Audiência preliminar'),
  art(116, 115, 73, 'Conciliação e conciliadores'),
  quest(165, 115, 'Fácil', 'Termo circunstanciado e audiência preliminar', 'Audiência preliminar', [32, 28, 40]),

  art(118, 116, 74, 'Composição dos danos civis'),
  art(119, 116, 75, 'Representação do ofendido'),
  quest(166, 116, 'Fácil', 'Composição dos danos civis', 'Composição civil', [34, 33, 29, 31]),
  art(120, 116, 76, 'Transação penal'),
  quest(167, 116, 'Médio', 'Transação penal', 'Transação penal', [55, 27, 30, 38, 39]),
  quest(168, 116, 'Difícil', 'Da ocorrência ao acordo', 'Da ocorrência ao acordo', [26, 35, 22, 23]),

  art(122, 117, 77, 'Denúncia e queixa orais'),
  art(123, 117, 78, 'Citação e preparação da audiência', 'Preparação da audiência'),
  art(124, 117, 79, 'Nova chance de conciliação'),
  art(125, 117, 80, 'Proibição de adiamento'),
  art(126, 117, 81, 'Audiência de instrução e julgamento', 'Instrução e julgamento'),
  quest(169, 117, 'Médio', 'Procedimento sumaríssimo', 'Sumaríssimo', [25, 24, 37, 43]),

  art(127, 118, 82, 'Apelação'),
  quest(170, 118, 'Fácil', 'Apelação', 'Apelação', [52, 53, 56, 49, 47]),
  art(128, 118, 83, 'Embargos de declaração'),
  quest(171, 118, 'Médio', 'Apelação e embargos', 'Apelação e embargos', [51, 46, 42, 54]),
  quest(172, 118, 'Difícil', 'Do procedimento aos recursos', 'Do rito aos recursos', [44, 48, 50, 11]),

  art(134, 119, 88, 'Representação nas lesões corporais', 'Lesões corporais'),
  quest(173, 119, 'Fácil', 'Representação nas lesões corporais', 'Lesões corporais', [72, 60, 9]),
  art(136, 119, 89, 'Suspensão condicional do processo', 'Suspensão do processo'),
  quest(174, 119, 'Fácil', 'Quando cabe e como termina a suspensão', 'Suspensão: base', [70, 69, 71, 65]),
  quest(175, 119, 'Médio', 'Condições e revogação da suspensão', 'Suspensão: revogação', [64, 61, 41]),
  quest(176, 119, 'Difícil', 'Suspensão, Código Penal e tribunais', 'Suspensão: tribunais', [67, 66, 58]),

  quest(177, 120, 'Médio', 'Revisão geral I', 'Revisão geral I', [45, 63, 62, 8]),
  quest(178, 120, 'Difícil', 'Revisão geral II', 'Revisão geral II', [5, 68, 36, 57]),
]

/**
 * Fases de questões da primeira divisão, publicada em 25/12/2026. Quem já as concluiu
 * recebe como concluídas as fases atuais formadas só por questões delas.
 */
export const FASES_ANTIGAS_9099: Record<number, number[]> = {
  104: [1, 2, 3, 4, 6, 7, 10, 12, 13, 14, 16, 17, 18, 20],
  111: [21, 22, 24],
  117: [23, 25, 26, 28, 32, 40],
  121: [27, 29, 30, 31, 33, 34, 38, 39, 41, 55],
  129: [37, 42, 43, 44, 46, 47, 48, 49, 50, 51, 52, 53, 54, 56],
  135: [9, 60, 72],
  137: [58, 61, 64, 65, 66, 67, 69, 70, 71],
  142: [5, 8, 11, 19, 35, 36, 45, 57, 59, 62, 63, 68],
}
