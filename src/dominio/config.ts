/** Regras do jogo. Ajuste os números aqui; as telas e a lógica leem deste arquivo. */
export const REGRAS = {
  vidasMaximas: 5,
  minutosPorVida: 30,
  /** Acertos em revisão necessários para recuperar um coração. */
  acertosRevisaoPorVida: 5,
  custoPular: 1,

  xpAcerto: 10,
  xpRevisao: 5,
  xpFaseConcluida: 50,
  xpFasePerfeita: 20,
  xpBau: 30,
  /** A cada N acertos seguidos, um bônus. */
  sequenciaParaBonus: 5,
  xpBonusSequencia: 10,

  percentualMinimoPadrao: 80,
  opcoesPercentual: [60, 70, 80, 90, 100],

  /** Intervalos da repetição espaçada, em dias, por nível. Nível 0 = revisar já. */
  intervalosRevisao: [0, 1, 3, 7, 14, 30, 60],
  /** Níveis perdidos ao errar de novo. */
  quedaAoErrar: 2,
  tamanhoRevisao: 10,
  /** Dias sem praticar até uma fase concluída voltar para a lista de revisão. */
  diasParaReverFase: 14,
} as const
