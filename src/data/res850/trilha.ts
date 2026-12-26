import { dicasDe, fasesDe, lacunasDe, quest } from '../montagem'
import type { Fase, Modulo } from '../tipos'
import { ARTIGOS_850 } from './artigos'

export const MODULOS_850: Modulo[] = [
  { id: 401, titulo: 'Conceito, objetivos e direitos', tituloCurto: 'Conceito e Objetivos' },
  { id: 402, titulo: 'Quem pode, jornada e regras', tituloCurto: 'Jornada e Regras' },
  { id: 403, titulo: 'Requerimento, vedações e deveres', tituloCurto: 'Requerimento e Deveres' },
  { id: 404, titulo: 'Gestão, produtividade e desligamento', tituloCurto: 'Gestão e Metas' },
  { id: 405, titulo: 'Teletrabalho de magistrados', tituloCurto: 'Magistrados' },
  { id: 406, titulo: 'Condições especiais de trabalho', tituloCurto: 'Condições Especiais' },
  { id: 407, titulo: 'Disposições finais', tituloCurto: 'Disposições Finais' },
]

const artigos = fasesDe(ARTIGOS_850)

/**
 * Cada questão vem depois de todos os artigos que a explicação dela cita. O teste de conteúdo confere.
 * No caderno, as questões 14 e 15 repetem a 1 e a 2: ficaram em fases distantes, como reforço.
 */
export const FASES_850: Fase[] = [
  ...artigos(401, 1, 6),
  quest(441, 401, 'Fácil', 'Conceito, objetivos e direitos|Conceito e objetivos', [39, 26]),
  quest(442, 401, 'Médio', 'Quem decide os dissensos|Dissensos', [37, 36]),
  ...artigos(402, 7, 9),
  quest(443, 402, 'Fácil', 'Quem pode e em que horário|Quem pode', [35, 24, 25, 23]),
  quest(444, 402, 'Fácil', 'Almoço, contato e limites|Almoço e limites', [27, 22, 20]),
  quest(445, 402, 'Médio', 'Cálculo, meta e banco de horas|Limites e metas', [5, 21, 34]),
  ...artigos(403, 10, 13),
  quest(446, 403, 'Fácil', 'Requerimento, deveres e denúncia|Requerimento', [19, 4, 32]),
  quest(447, 403, 'Médio', 'Quem pode aderir|Quem pode aderir', [33, 3, 42, 18]),
  quest(448, 403, 'Médio', 'Descumprimento dos deveres|Descumprimento', [17, 16]),
  ...artigos(404, 14, 22),
  quest(449, 404, 'Fácil', 'Plano, presença e custos|Plano e custos', [2, 13, 38]),
  quest(450, 404, 'Médio', 'Relatórios, metas e desligamento|Metas e desligamento', [1, 12, 31, 41]),
  ...artigos(405, 23, 27),
  quest(451, 405, 'Médio', 'Regras para magistrados|Magistrados', [10, 11, 29]),
  ...artigos(406, 28, 37),
  quest(452, 406, 'Médio', 'Condições especiais na prática|Condições especiais', [9, 8, 7]),
  ...artigos(407, 38, 40),
  quest(453, 407, 'Fácil', 'Estagiários e reforço|Estagiários e reforço', [28, 30, 15, 14]),
  quest(454, 407, 'Médio', 'Inclusão e regras finais|Inclusão e final', [6, 40]),
]

export const LACUNAS_850 = lacunasDe(ARTIGOS_850, '850-')

export const DICAS_850 = dicasDe(ARTIGOS_850, {
  441: 'Um único verbo trocado muda o objetivo. Leia devagar.',
  442: 'As duas questões parecem iguais. Repare em quem está em conflito.',
  443: 'Pergunte: quem pede, quem justifica e quem aprecia?',
  444: 'Lembre a duração, a tolerância e a janela de horário do intervalo.',
  445: 'Faça a conta e arredonde para o lado que a norma manda.',
  446: 'Procure a alternativa que traz todos os requisitos, sem dispensar nenhum.',
  447: 'Monte uma tabela com os prazos do art. 11 e compare caso a caso.',
  448: 'Conte quantos deveres foram descumpridos antes de ler as alternativas.',
  449: 'O plano é construído em conjunto. E o bolso do Tribunal fica fechado.',
  450: 'Confira cada periodicidade: há prazos semestrais e prazos anuais.',
  451: 'Veja se a regra vale só para quem está em teletrabalho ou para todos.',
  452: 'Lembre a quem o pedido é dirigido e o prazo para comunicar mudanças.',
  453: 'Duas questões daqui você já viu: servem para conferir se o conteúdo ficou.',
  454: 'Condição especial não é exclusão. Desconfie de alternativas que afastam o servidor.',
})

export const NOTAS_850: Record<number, string> = {
  7: 'O caput tem a redação da Resolução nº 864/2022.',
  9: 'O inciso V tem a redação da Resolução nº 864/2022.',
  10: 'O § 5º tem a redação da Resolução nº 864/2022, que também incluiu os §§ 7º e 8º.',
  12: 'A palavra “confidenciabilidade”, no inciso X, está assim no texto oficial.',
  14: 'O inciso VI foi incluído pela Resolução nº 864/2022.',
  18: 'O § 3º foi incluído pela Resolução nº 864/2022.',
  19: 'O inciso VI foi incluído pela Resolução nº 864/2022, que também mudou o § 2º.',
  20: 'O parágrafo único tem a redação da Resolução nº 864/2022.',
  28: 'O § 2º foi regulamentado pela Portaria nº 10.263/2023.',
  29: 'O texto oficial diz “artigo 29”, mas as pessoas mencionadas estão no art. 28. A grafia “aproximálo(a)” também é do original.',
  40: 'Artigo incluído pela Resolução nº 864/2022.',
}
