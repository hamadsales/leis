/** Alterações feitas em relação ao PDF de planejamento da trilha, exibidas no app e em docs/REGISTRO_JURIDICO.md. */
export type TipoCorrecao = 'Precisão jurídica' | 'Mais de uma resposta possível' | 'Item sem lacuna' | 'Resposta exposta' | 'Redação'

export interface Correcao {
  fase: number
  item: number
  tipo: TipoCorrecao
  antes: string
  depois: string
  motivo: string
}

export const CORRECOES: Correcao[] = [
  { fase: 5, item: 2, tipo: 'Precisão jurídica', antes: '…está relacionada às decisões que deferem providências cautelares e [antecipatórias].', depois: '…está relacionada às providências cautelares e [antecipatórias] do artigo 3º.',
    motivo: 'O art. 4º ressalva “os casos do art. 3º”. Não limita a exceção às decisões que deferem a medida.' },
  { fase: 19, item: 4, tipo: 'Precisão jurídica', antes: 'A oitiva terá como finalidade esclarecer os contornos fáticos da [controvérsia].', depois: 'A oitiva versará sobre os contornos fáticos da [controvérsia].',
    motivo: 'Pelo art. 16, § 1º, a finalidade é encaminhar a composição amigável. Os contornos fáticos são o objeto da oitiva.' },
  { fase: 22, item: 12, tipo: 'Precisão jurídica', antes: 'As Turmas Recursais poderão exercer juízo de [retratação] ou declarar os pedidos prejudicados…', depois: 'Elas poderão exercer juízo de [retratação] ou declararão os pedidos prejudicados…',
    motivo: 'O art. 19, § 6º, diz “poderão exercer juízo de retratação ou os declararão prejudicados”. O sujeito foi trocado porque “Turmas Recursais” é a resposta do item 11, no mesmo cartão.' },
  { fase: 22, item: 1, tipo: 'Redação', antes: '…poderá provocar a manifestação deste para que [dirima a divergência].', depois: '…poderá provocar a manifestação deste, que [dirimirá a divergência].',
    motivo: 'Literalidade do art. 19, caput.' },
  { fase: 25, item: 2, tipo: 'Redação', antes: '…as normas do respectivo [Regimento].', depois: '…as normas do [Regimento].', motivo: 'O art. 21 não usa a palavra “respectivo”.' },
  { fase: 8, item: 5, tipo: 'Mais de uma resposta possível', antes: '…é de 30 dias, e não de [15 dias].', depois: '…é de [30 dias], e não de 15 dias.',
    motivo: 'Qualquer prazo diferente de 30 dias completaria a frase original. A lacuna passou para o prazo legal (art. 7º).' },
  { fase: 8, item: 4, tipo: 'Item sem lacuna', antes: 'A Fazenda Pública não possui prazo em dobro para contestar ou recorrer…', depois: 'A Fazenda Pública não possui [prazo em dobro] para contestar ou recorrer…',
    motivo: 'O item não trazia palavra oculta.' },
  { fase: 13, item: 2, tipo: 'Item sem lacuna', antes: '…não depende de remessa necessária para produzir seus efeitos.', depois: '…não depende de [remessa necessária] para produzir seus efeitos.',
    motivo: 'O item não trazia palavra oculta. “Remessa necessária” é sinônimo de “reexame necessário”, a expressão usada no art. 11.' },
  { fase: 2, item: 10, tipo: 'Resposta exposta', antes: '…não aparecem expressamente entre as exclusões do § 1º do artigo [2º].', depois: '…[não aparecem] expressamente entre as exclusões do § 1º do artigo 2º.',
    motivo: 'O cartão já mostra “Art. 2º”. A lacuna foi para o ponto cobrado em prova.' },
  { fase: 6, item: 7, tipo: 'Resposta exposta', antes: '…as sociedades de economia mista entre as entidades que podem figurar como réus no artigo [5º].', depois: '…as [sociedades de economia mista] entre as entidades que podem figurar como réus no artigo 5º.',
    motivo: 'O cartão já mostra “Art. 5º”.' },
  { fase: 7, item: 2, tipo: 'Resposta exposta', antes: 'As regras sobre citações e intimações são tratadas no artigo [6º].', depois: 'As regras sobre [citações e intimações] são tratadas no artigo 6º.', motivo: 'O cartão já mostra “Art. 6º”.' },
  { fase: 13, item: 3, tipo: 'Resposta exposta', antes: 'A regra de inexistência do reexame necessário encontra-se no artigo [11].', depois: 'A regra de [inexistência] do reexame necessário encontra-se no artigo 11.', motivo: 'O cartão já mostra “Art. 11”.' },
  { fase: 32, item: 2, tipo: 'Resposta exposta', antes: 'A regra de vigência encontra-se no artigo [28].', depois: 'A regra de [vigência] encontra-se no artigo 28.', motivo: 'O cartão já mostra “Art. 28”.' },
  { fase: 15, item: 12, tipo: 'Resposta exposta', antes: '…ultrapassar o limite para pagamento independentemente de precatório, o pagamento será realizado sempre por meio de [precatório].', depois: '…ultrapassar o limite da obrigação de pequeno valor, o pagamento será realizado sempre por meio de [precatório].',
    motivo: 'A palavra oculta aparecia na própria frase.' },
  { fase: 21, item: 6, tipo: 'Resposta exposta', antes: 'Também será julgado pelo STJ o pedido quando a decisão proferida estiver em contrariedade com súmula do [Superior Tribunal de Justiça].', depois: 'O pedido também será julgado pelo tribunal que editou a súmula quando a decisão proferida estiver em contrariedade com súmula do [Superior Tribunal de Justiça].',
    motivo: 'A sigla “STJ” entregava a resposta.' },
  { fase: 15, item: 11, tipo: 'Redação', antes: 'Também é vedada a expedição de precatório complementar…', depois: 'É vedada a expedição de precatório complementar…', motivo: 'O item ficou separado do anterior, e “Também” perdeu a referência.' },
]
