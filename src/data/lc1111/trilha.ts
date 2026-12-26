import { dicasDe, fasesDe, lacunasDe, quest } from '../montagem'
import type { Fase, Modulo } from '../tipos'
import { ARTIGOS_1111 } from './artigos'

export const MODULOS_1111: Modulo[] = [
  { id: 201, titulo: 'Quadro de Pessoal, vencimentos e jornadas', tituloCurto: 'Quadro e Vencimentos' },
  { id: 202, titulo: 'Ingresso e estágio probatório', tituloCurto: 'Ingresso e Estágio' },
  { id: 203, titulo: 'Evolução na carreira e Progressão', tituloCurto: 'Progressão' },
  { id: 204, titulo: 'Promoção', tituloCurto: 'Promoção' },
  { id: 205, titulo: 'Acesso aos cargos em comissão', tituloCurto: 'Acesso' },
  { id: 206, titulo: 'Comitê, gratificações e Adicional de Qualificação', tituloCurto: 'Gratificações e AQ' },
  { id: 207, titulo: 'Disposições gerais e finais', tituloCurto: 'Gerais e Finais' },
  { id: 208, titulo: 'Disposições Transitórias', tituloCurto: 'Transitórias' },
]

const artigos = fasesDe(ARTIGOS_1111)

/** Cada questão vem depois de todos os artigos que a explicação dela cita. O teste de conteúdo confere. */
export const FASES_1111: Fase[] = [
  ...artigos(201, 1, 7),
  ...artigos(202, 8, 11),
  quest(257, 202, 'Fácil', 'Vencimentos, ingresso e estágio|Ingresso e estágio', [20, 14, 15]),
  ...artigos(203, 12, 20),
  quest(258, 203, 'Fácil', 'Evolução e Progressão|Progressão: base', [11, 19, 10]),
  quest(259, 203, 'Médio', 'Requisitos e interrupção|Progressão: detalhes', [21, 9]),
  ...artigos(204, 21, 28),
  quest(260, 204, 'Fácil', 'Promoção|Promoção: base', [7, 6]),
  quest(261, 204, 'Médio', 'Progressão e Promoção comparadas|Progressão × Promoção', [25, 8, 22]),
  ...artigos(205, 29, 33),
  quest(262, 205, 'Fácil', 'Conceitos e percentuais do Acesso|Acesso: base', [17, 23]),
  quest(263, 205, 'Médio', 'Requisitos do Acesso|Acesso: requisitos', [5, 18, 13]),
  ...artigos(206, 34, 37.9),
  quest(264, 206, 'Fácil', 'Percentuais das gratificações|Percentuais', [4, 1]),
  quest(265, 206, 'Médio', 'Adicional de Qualificação e revisão|AQ e revisão', [12, 24]),
  ...artigos(207, 38, 51),
  quest(266, 207, 'Médio', 'Novo cargo e nível superior|Novo cargo', [3, 2, 16]),
  ...artigos(208, 1001, 1003),
]

export const LACUNAS_1111 = lacunasDe(ARTIGOS_1111, '1111-')

export const DICAS_1111 = dicasDe(ARTIGOS_1111, {
  257: 'Desconfie de alternativas com “unicamente”, “todos” ou “facultativa”. Volte à letra do artigo.',
  258: 'Antes de marcar, pergunte: quem executa, quem julga o recurso e em que prazo?',
  259: 'Atenção ao ponto de partida da contagem e às exceções à interrupção.',
  260: 'Lembre em que grau do nível o servidor precisa estar.',
  261: 'Um instituto muda só o grau; o outro muda duas coisas. Separe os dois antes de ler as alternativas.',
  262: 'Leia as definições procurando o que muda: grau, nível ou tipo de cargo.',
  263: 'Confira de quem são os critérios e quais avaliações a lei olha.',
  264: 'Os percentuais do Adicional de Qualificação mudaram em 2026. Use os atuais.',
  265: 'O adicional tem mais limites que benefícios. Procure a alternativa que respeita todos eles.',
  266: 'Quem já é servidor tem duas proteções ao mudar de cargo. Lembre quais são.',
})

export const NOTAS_1111: Record<number, string> = {
  3: 'O inciso III tem a redação da Lei Complementar nº 1.217/2013, que criou os dois níveis.',
  4: 'A Lei nº 18.373, de 23/12/2025, extinguiu os cargos de Auxiliar de Saúde Judiciário, Enfermeiro Judiciário e Médico Judiciário. O texto do artigo não foi alterado. Os §§ 3º e 4º foram incluídos em 2013.',
  14: 'O inciso I tem a redação da Lei Complementar nº 1.217/2013. Antes, o interstício era de 2 anos.',
  16: 'Redação da Lei Complementar nº 1.217/2013. Antes, eram exigidos 2 resultados positivos.',
  22: 'Redação da Lei Complementar nº 1.217/2013. Antes, o interstício era de 2 anos.',
  36: 'Percentuais da Lei Complementar nº 1.137/2011. Antes, eram 61% (Pesquisador) e 138% (Estenotipista).',
  37: 'Redação da Lei Complementar nº 1.273/2015, em vigor desde 18/09/2018. Antes, a gratificação era de 15,51%.',
  37.1: 'Artigo incluído pela Lei Complementar nº 1.217/2013.',
  37.2: 'Percentuais da Lei Complementar nº 1.441, de 05/05/2026. Antes, eram 12,5% (Doutor), 10% (Mestre), 7,5% (Especialização) e 5% (graduação). Questões antigas podem usar esses números.',
  42: 'A Lei Complementar nº 1.415/2024 criou mais 100 cargos de Analista de Sistemas Judiciário.',
}
