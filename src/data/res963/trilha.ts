import { dicasDe, fasesDe, lacunasDe, quest } from '../montagem'
import type { Fase, Modulo } from '../tipos'
import { ARTIGOS_963 } from './artigos'

export const MODULOS_963: Modulo[] = [
  { id: 301, titulo: 'Princípios e governança do sistema', tituloCurto: 'Governança' },
  { id: 302, titulo: 'Implantação e sistema legado', tituloCurto: 'Implantação' },
  { id: 303, titulo: 'Usuários do eproc', tituloCurto: 'Usuários' },
  { id: 304, titulo: 'Acesso, indisponibilidade e prazos', tituloCurto: 'Acesso e Prazos' },
  { id: 305, titulo: 'Integrações e atos processuais', tituloCurto: 'Atos Processuais' },
  { id: 306, titulo: 'Consulta, sigilo e segundo grau', tituloCurto: 'Sigilo e Recursos' },
  { id: 307, titulo: 'Uso inadequado e disposições finais', tituloCurto: 'Uso Inadequado' },
]

const artigos = fasesDe(ARTIGOS_963)

/** Cada questão vem depois de todos os artigos que a explicação dela cita. O teste de conteúdo confere. */
export const FASES_963: Fase[] = [
  ...artigos(301, 1, 2),
  quest(344, 301, 'Fácil', 'Princípios do eproc|Princípios', [21, 26]),
  ...artigos(301, 3, 8),
  quest(345, 301, 'Médio', 'Órgãos da governança|Órgãos', [27, 16, 7, 44]),
  ...artigos(302, 9, 14),
  quest(346, 302, 'Fácil', 'Implantação e sistema correto|Implantação', [5, 28]),
  quest(347, 302, 'Médio', 'eproc e sistema legado|eproc × legado', [10, 25, 13]),
  ...artigos(303, 15, 18),
  quest(348, 303, 'Fácil', 'Usuários e deveres|Usuários e deveres', [4, 15, 36]),
  quest(349, 303, 'Médio', 'Credenciamento|Credenciamento', [43, 11, 29]),
  ...artigos(304, 19, 21),
  quest(350, 304, 'Fácil', 'Acesso e indisponibilidade|Acesso', [40, 30]),
  quest(351, 304, 'Médio', 'Prorrogação de prazos|Prazos', [9, 19, 20]),
  ...artigos(305, 22, 29),
  quest(352, 305, 'Fácil', 'Movimentações e eventos|Eventos', [3, 2]),
  quest(353, 305, 'Médio', 'Peticionamento e tempestividade|Tempestividade', [6, 38, 23, 42]),
  quest(354, 305, 'Difícil', 'Atos, prazos e governança|Atos e prazos', [41, 37]),
  ...artigos(306, 30, 36),
  quest(355, 306, 'Fácil', 'Recursos no segundo grau|Recursos: base', [1, 34]),
  quest(356, 306, 'Médio', 'Sigilo, certidões e recursos|Sigilo e certidões', [17, 31, 32, 14]),
  quest(357, 306, 'Difícil', 'Apelação e agravo comparados|Apelação × agravo', [8, 12]),
  ...artigos(307, 37, 43),
  quest(358, 307, 'Médio', 'Petição física e regras finais|Regras finais', [39, 35, 18, 22]),
  quest(359, 307, 'Difícil', 'Casos práticos da vara|Casos práticos', [24, 33]),
]

export const LACUNAS_963 = lacunasDe(ARTIGOS_963, '963-')

export const DICAS_963 = dicasDe(ARTIGOS_963, {
  344: 'As alternativas erradas costumam puxar para o caso local ou particular. Lembre para que lado vão os princípios.',
  345: 'Monte o quadro: quem coordena, quem subsidia, e quem ouve o público externo.',
  346: 'Pense em quem carrega a responsabilidade pela escolha do sistema.',
  347: 'Processo novo e processo antigo seguem caminhos diferentes.',
  348: 'Dever do usuário é uma coisa; objetivo da governança é outra.',
  349: 'Confira quem credencia cada tipo de usuário e em quantas horas o acesso deve ser cortado.',
  350: 'Anote os horários do enunciado antes de ler as alternativas.',
  351: 'Some os minutos e veja em qual faixa do dia eles caem. Repare também na data para onde o prazo vai.',
  352: 'O sistema registra tudo sozinho. Pergunte quando o trabalho manual ainda é necessário.',
  353: 'O que conta é o fim da transmissão, no relógio do sistema.',
  354: 'Analise item por item, sem pressa: basta um detalhe errado.',
  355: 'Separe três recursos: apelação, agravo de instrumento e recurso em sentido estrito.',
  356: 'Uma das questões pede a alternativa incorreta. Leia o comando até o fim.',
  357: 'Mesmos autos ou autos apartados? Com cópias ou sem cópias?',
  358: 'A petição em papel é a última saída. Lembre todas as condições.',
  359: 'Estas questões misturam vários capítulos. Resolva uma alternativa de cada vez.',
})

export const NOTAS_963: Record<number, string> = {
  30: 'A Resolução nº 121/2010 do CNJ trata da divulgação de dados processuais na internet.',
  37: 'O art. 18, parágrafo único, liga o descumprimento dos deveres do usuário às medidas dos arts. 37 e seguintes.',
}
