import { exerciciosDoArtigo, type Linha, type LinhaFixacao } from '../lacunas/construtor'

const artigo = (n: number, literais: Linha[], fixacao: LinhaFixacao[]) => exerciciosDoArtigo(n, literais, fixacao, '9099-')

export const ARTIGOS_77_A_92 = [
  ...artigo(77, [
    ['caput', 'Na ação penal de iniciativa [[pública]], quando não houver aplicação de pena, pela [[ausência]] do autor do fato, ou pela não ocorrência da hipótese prevista no art. 76 desta Lei, o Ministério Público oferecerá ao Juiz, de imediato, denúncia [[oral]], se não houver necessidade de [[diligências imprescindíveis]].',
      ['privada', 'confissão', 'escrita', 'testemunhas de defesa']],
    ['§ 1º', 'com dispensa do [[inquérito policial]], prescindir-se-á do exame do [[corpo de delito]] quando a materialidade do crime estiver aferida por [[boletim médico]] ou prova equivalente.',
      ['interrogatório', 'local do crime', 'depoimento da vítima']],
    ['§ 2º', 'Se a [[complexidade]] ou circunstâncias do caso não permitirem a formulação da denúncia, o Ministério Público poderá requerer ao Juiz o [[encaminhamento]] das peças existentes, na forma do parágrafo único do art. [[66]] desta Lei.',
      ['repercussão', 'arquivamento', '62', '89']],
    ['§ 3º', 'Na ação penal de iniciativa do [[ofendido]] poderá ser oferecida [[queixa oral]]',
      ['Ministério Público', 'denúncia escrita', 'transação penal']],
  ], [
    [[], 'A denúncia no Juizado baseia-se no termo circunstanciado e [[dispensa]] o inquérito policial.\nPara oferecer a denúncia, o boletim médico pode substituir o [[exame de corpo de delito]].',
      ['exige', 'interrogatório do acusado', 'depoimento da vítima']],
  ]),

  ...artigo(78, [
    ['caput', 'Oferecida a denúncia ou queixa, será reduzida a [[termo]], entregando-se [[cópia]] ao acusado, que com ela ficará [[citado]] e imediatamente cientificado da designação de dia e hora para a audiência de [[instrução e julgamento]]',
      ['sentença', 'intimação', 'absolvido', 'custódia']],
    ['§ 1º', 'cientificado da data da audiência de instrução e julgamento, devendo a ela trazer suas [[testemunhas]] ou apresentar requerimento para [[intimação]], no mínimo [[cinco dias]] antes de sua realização.',
      ['vítimas', 'adiamento', 'dez dias', 'quinze dias']],
    ['§§ 2º e 3º', 'Não estando presentes o [[ofendido]] e o responsável civil, serão intimados nos termos do art. [[67]] desta Lei para comparecerem à audiência de instrução e julgamento.\nAs [[testemunhas arroladas]] serão intimadas',
      ['conciliador', '76', '89', 'peças existentes']],
  ], [
    [[], 'O acusado presente é citado no ato, ao receber a [[cópia]] da acusação.\nSe quiser que suas testemunhas sejam intimadas, deve pedir com pelo menos [[cinco dias]] de antecedência.',
      ['sentença', 'dez dias', 'dois dias']],
  ]),

  ...artigo(79, [
    ['', 'No dia e hora designados para a audiência de [[instrução e julgamento]], se na fase [[preliminar]] não tiver havido possibilidade de tentativa de [[conciliação]] e de oferecimento de [[proposta]] pelo Ministério Público, proceder-se-á nos termos dos arts. 72, 73, 74 e 75 desta Lei.',
      ['custódia', 'recursal', 'prisão', 'recurso']],
    ['', 'se na fase preliminar [[não tiver havido]] possibilidade de tentativa de conciliação e de oferecimento de proposta pelo [[Ministério Público]], proceder-se-á nos termos dos arts. 72, 73, 74 e [[75]] desta Lei.',
      ['já tiver havido', 'conciliador', '77', '81']],
  ], [
    [[], 'Se a conciliação não pôde ser tentada na fase preliminar, ela [[ainda pode ocorrer]] no dia da audiência de instrução e julgamento.',
      ['não pode mais ocorrer', 'só pode ocorrer em recurso', 'depende de nova denúncia']],
  ]),

  ...artigo(80, [
    ['', '[[Nenhum]] ato será adiado, determinando o Juiz, quando [[imprescindível]], a [[condução coercitiva]] de quem deva comparecer.',
      ['Qualquer', 'conveniente', 'prisão preventiva', 'multa diária']],
    ['', 'Nenhum ato será [[adiado]], determinando o [[Juiz]], quando imprescindível, a condução coercitiva de quem deva [[comparecer]].',
      ['gravado', 'conciliador', 'indenizar']],
  ], [
    [[], 'Conforme o STF (ADPFs 395 e 444), a condução coercitiva não pode ser usada para levar o réu ao [[interrogatório]].\nA regra deste artigo é o [[não adiamento]] dos atos.',
      ['sigilo', 'pagamento da multa', 'adiamento automático']],
  ]),

  ...artigo(81, [
    ['caput', 'Aberta a audiência, será dada a palavra ao [[defensor]] para responder à acusação, após o que o Juiz [[receberá, ou não]], a denúncia ou queixa; havendo recebimento, serão ouvidas a [[vítima]] e as testemunhas de acusação e defesa, interrogando-se a seguir o [[acusado]], se presente',
      ['Ministério Público', 'homologará', 'perita', 'conciliador']],
    ['caput', 'interrogando-se a seguir o acusado, se [[presente]], passando-se imediatamente aos [[debates orais]] e à prolação da [[sentença]].',
      ['solto', 'memoriais escritos', 'denúncia']],
    ['§ 1º', 'Todas as provas serão produzidas na [[audiência de instrução e julgamento]], podendo o Juiz [[limitar ou excluir]] as que considerar excessivas, impertinentes ou [[protelatórias]].',
      ['fase preliminar', 'delegar ou adiar', 'essenciais']],
    ['§ 1º-A', 'todas as partes e demais sujeitos processuais presentes no ato deverão respeitar a [[dignidade da vítima]], sob pena de responsabilização [[civil, penal e administrativa]], cabendo ao [[juiz]] garantir o cumprimento do disposto neste artigo',
      ['ordem dos depoimentos', 'exclusivamente administrativa', 'defensor']],
    ['§ 1º-A, I e II', 'cabendo ao juiz garantir o cumprimento do disposto neste artigo, [[vedadas]]:\na manifestação sobre circunstâncias ou elementos [[alheios aos fatos]] objeto de apuração nos autos;\na utilização de linguagem, de informações ou de material que [[ofendam a dignidade]] da vítima ou de testemunhas.',
      ['permitidas', 'ligados às provas', 'confirmem o depoimento']],
    ['§§ 2º e 3º', 'De todo o ocorrido na audiência será lavrado [[termo]], assinado pelo Juiz e pelas [[partes]], contendo breve [[resumo]] dos fatos relevantes ocorridos em audiência e a sentença.\nA sentença, dispensado o [[relatório]], mencionará os elementos de convicção do Juiz.',
      ['mandado', 'testemunhas', 'julgamento', 'dispositivo']],
  ], [
    [[], 'No Juizado, a defesa fala [[antes]] de o juiz decidir se recebe a denúncia ou queixa.\nO interrogatório do acusado vem [[depois]] da oitiva da vítima e das testemunhas.\nA sentença pode dispensar o [[relatório]].',
      ['em vez', 'fundamento', 'dispositivo']],
  ]),

  ...artigo(82, [
    ['caput', 'Da decisão de [[rejeição]] da denúncia ou queixa e da sentença caberá [[apelação]], que poderá ser julgada por turma composta de [[três Juízes]] em exercício no [[primeiro grau]] de jurisdição, reunidos na sede do Juizado.',
      ['recebimento', 'recurso em sentido estrito', 'três Desembargadores', 'segundo grau']],
    ['§ 1º', 'A apelação será interposta no prazo de [[dez dias]], contados da [[ciência da sentença]] pelo Ministério Público, pelo réu e seu defensor, por petição [[escrita]], da qual constarão as [[razões]] e o pedido do recorrente.',
      ['cinco dias', 'quinze dias', 'data do fato', 'oral', 'testemunhas']],
    ['§ 2º', 'O recorrido será intimado para oferecer resposta [[escrita]] no prazo de [[dez dias]].',
      ['oral', 'cinco dias', 'oito dias']],
    ['§§ 3º e 4º', 'As partes poderão requerer a [[transcrição]] da gravação da fita magnética a que alude o § 3º do art. 65 desta Lei.\nAs partes serão intimadas da data da sessão de julgamento pela [[imprensa]].',
      ['destruição', 'polícia', 'vítima']],
    ['§ 5º', 'Se a sentença for [[confirmada]] pelos próprios fundamentos, a [[súmula do julgamento]] servirá de [[acórdão]].',
      ['reformada', 'petição do recorrente', 'mandado']],
  ], [
    [[], 'Contra a rejeição da denúncia, no Juizado, cabe [[apelação]], e não recurso em sentido estrito.\nO prazo é de [[dez dias]], e as razões são apresentadas [[junto]] com a interposição.',
      ['agravo', 'cinco dias', 'oito dias', 'em conflito']],
  ]),

  ...artigo(83, [
    ['caput', 'Cabem [[embargos de declaração]] quando, em sentença ou [[acórdão]], houver [[obscuridade]], contradição ou omissão.',
      ['embargos infringentes', 'denúncia', 'injustiça']],
    ['§ 1º', 'Os embargos de declaração serão opostos por escrito ou [[oralmente]], no prazo de [[cinco dias]], contados da [[ciência da decisão]].',
      ['por edital', 'dez dias', 'dois dias', 'data do fato']],
    ['§§ 2º e 3º', 'Os embargos de declaração [[interrompem]] o prazo para a interposição de recurso.\nOs erros [[materiais]] podem ser corrigidos [[de ofício]].',
      ['suspendem', 'de julgamento', 'somente por recurso']],
  ], [
    [[], 'Com a mudança feita pelo CPC de 2015, os embargos deixaram de suspender e passaram a [[interromper]] o prazo do recurso.\nCom isso, o prazo recomeça a contar [[do zero]].',
      ['reduzir', 'dobrar', 'de onde parou']],
  ]),

  ...artigo(84, [
    ['caput', 'Aplicada [[exclusivamente]] pena de multa, seu cumprimento far-se-á mediante pagamento na [[Secretaria do Juizado]].',
      ['cumulativamente', 'Fazenda Pública', 'Delegacia de Polícia']],
    ['parágrafo único', 'Efetuado o pagamento, o Juiz declarará [[extinta a punibilidade]], determinando que a condenação não fique constando dos [[registros criminais]], exceto para fins de [[requisição judicial]].',
      ['suspensa a pena', 'registros civis', 'consulta pública']],
  ], [
    [[], 'Paga a multa aplicada sozinha, o juiz declara extinta a [[punibilidade]].\nDepois disso, a condenação só consta dos registros criminais para fins de [[requisição judicial]].',
      ['culpabilidade', 'pedido da vítima', 'concurso público']],
  ]),

  ...artigo(85, [
    ['', '[[Não efetuado]] o pagamento de multa, será feita a [[conversão]] em pena privativa da liberdade, ou [[restritiva de direitos]], nos termos previstos em lei.',
      ['Comprovado', 'redução', 'de advertência']],
    ['', 'será feita a conversão em pena [[privativa da liberdade]], ou restritiva de direitos, nos termos [[previstos em lei]].',
      ['de perda do cargo', 'fixados pela vítima', 'acordados pelas partes']],
  ], [
    [[], 'A letra deste artigo prevê a conversão da multa não paga em pena privativa da liberdade ou [[restritiva de direitos]].\nHoje, o art. 51 do Código Penal trata a multa como [[dívida de valor]].',
      ['de advertência', 'crime autônomo', 'contravenção']],
  ]),

  ...artigo(86, [
    ['', 'A execução das penas [[privativas de liberdade]] e restritivas de direitos, ou de [[multa cumulada]] com estas, será processada perante o [[órgão competente]], nos termos da lei.',
      ['de advertência', 'multa isolada', 'próprio conciliador']],
    ['', 'A [[execução]] das penas privativas de liberdade e [[restritivas de direitos]], ou de multa cumulada com estas, será processada perante o órgão competente, nos termos da [[lei]].',
      ['conciliação', 'de advertência', 'denúncia']],
  ], [
    [[], 'A multa aplicada [[sozinha]] é paga na Secretaria do Juizado.\nJá a multa cumulada com outra pena é executada perante o [[órgão competente]].',
      ['em dobro', 'com prisão', 'conciliador']],
  ]),

  ...artigo(87, [
    ['', 'Nos casos de homologação do [[acordo civil]] e aplicação de pena [[restritiva de direitos ou multa]] (arts. 74 e 76, § 4º), as despesas processuais serão [[reduzidas]], conforme dispuser [[lei estadual]].',
      ['recurso', 'privativa de liberdade', 'dobradas', 'lei federal']],
    ['', 'as [[despesas processuais]] serão reduzidas, conforme dispuser lei [[estadual]].',
      ['penas aplicadas', 'federal', 'municipal']],
  ], [
    [[], 'Quem faz acordo civil ou transação penal tem as despesas processuais [[reduzidas]], na forma da lei [[estadual]].',
      ['dobradas', 'federal', 'municipal']],
  ]),

  ...artigo(88, [
    ['', 'Além das hipóteses do Código Penal e da legislação especial, dependerá de [[representação]] a ação penal relativa aos crimes de lesões corporais [[leves]] e lesões [[culposas]].',
      ['queixa', 'graves', 'gravíssimas', 'dolosas']],
    ['', 'Além das hipóteses do [[Código Penal]] e da legislação especial, dependerá de representação a [[ação penal]] relativa aos crimes de [[lesões corporais]] leves e lesões culposas.',
      ['Código Civil', 'execução da pena', 'ameaças']],
  ], [
    [[], 'A ação penal por lesão corporal leve é pública [[condicionada]] à representação.\nA lesão corporal [[grave]] não foi incluída nessa exigência.',
      ['incondicionada', 'privada', 'culposa']],
    [[], 'Na violência doméstica e familiar contra a mulher, a Lei nº 9.099/1995 [[não se aplica]], conforme o art. 41 da Lei nº 11.340/2006.',
      ['se aplica por inteiro', 'se aplica em parte', 'é facultativa']],
  ]),

  ...artigo(89, [
    ['caput', 'Nos crimes em que a pena [[mínima]] cominada for igual ou inferior a [[um ano]], [[abrangidas ou não]] por esta Lei, o Ministério Público, ao oferecer a denúncia, poderá propor a suspensão do processo, por [[dois a quatro anos]]',
      ['máxima', 'dois anos', 'desde que abrangidas', 'um a três anos']],
    ['caput', 'desde que o acusado não esteja sendo [[processado]] ou não tenha sido [[condenado]] por outro crime, presentes os demais requisitos que autorizariam a [[suspensão condicional da pena]]',
      ['ouvido', 'absolvido', 'substituição da pena']],
    ['§ 1º', 'na presença do Juiz, este, [[recebendo]] a denúncia, poderá suspender o processo, submetendo o acusado a [[período de prova]], sob as seguintes condições:',
      ['rejeitando', 'arquivando', 'regime semiaberto']],
    ['§ 1º, I e II', '[[reparação do dano]], salvo [[impossibilidade]] de fazê-lo;\nproibição de freqüentar determinados [[lugares]];',
      ['confissão do crime', 'desinteresse', 'cursos']],
    ['§ 1º, III e IV', 'proibição de ausentar-se da [[comarca]] onde reside, sem autorização do [[Juiz]];\ncomparecimento pessoal e obrigatório a juízo, [[mensalmente]], para informar e justificar suas [[atividades]].',
      ['residência', 'delegado', 'semanalmente', 'dívidas']],
    ['§ 2º', 'O Juiz [[poderá]] especificar [[outras condições]] a que fica subordinada a suspensão, desde que adequadas ao fato e à [[situação pessoal]] do acusado.',
      ['não poderá', 'novas penas', 'vontade']],
    ['§ 3º', 'A suspensão [[será revogada]] se, no curso do prazo, o beneficiário vier a ser processado por outro [[crime]] ou não efetuar, sem motivo justificado, a [[reparação do dano]].',
      ['poderá ser revogada', 'credor', 'mudança de endereço']],
    ['§ 4º', 'A suspensão [[poderá ser revogada]] se o acusado vier a ser processado, no curso do prazo, por [[contravenção]], ou descumprir qualquer outra [[condição imposta]].',
      ['será revogada', 'crime', 'ordem da vítima']],
    ['§§ 5º a 7º', 'Expirado o prazo sem revogação, o Juiz declarará [[extinta a punibilidade]].\n[[Não correrá]] a prescrição durante o prazo de suspensão do processo.\nSe o acusado não aceitar a proposta prevista neste artigo, o processo [[prosseguirá]] em seus ulteriores termos.',
      ['absolvido o acusado', 'Correrá', 'será arquivado']],
  ], [
    [[], 'Revogação [[obrigatória]]: novo processo por outro crime ou falta injustificada de reparação do dano.\nRevogação [[facultativa]]: novo processo por contravenção ou descumprimento de outra condição.',
      ['proibida', 'parcial', 'tácita']],
    [[], 'A suspensão condicional do processo leva em conta a pena [[mínima]] do crime.\nO conceito de menor potencial ofensivo leva em conta a pena [[máxima]].',
      ['média', 'pecuniária', 'acessória']],
    [[], 'Pelo Tema 920 do STJ, o benefício pode ser revogado mesmo depois de vencido o prazo, desde que o descumprimento tenha ocorrido [[durante o período de prova]].',
      ['antes da denúncia', 'depois da extinção da punibilidade', 'em outra comarca']],
  ]),

  ...artigo(90, [
    ['', 'As disposições desta Lei [[não se aplicam]] aos processos penais cuja [[instrução]] já estiver [[iniciada]].',
      ['aplicam-se', 'defesa', 'anulada']],
  ], [
    [[], 'O artigo trata dos processos que já estavam com a [[instrução]] iniciada.\nNa ADI 1.719, o STF decidiu que ele não impede a aplicação das normas penais [[mais favoráveis]] ao réu.',
      ['execução', 'mais severas', 'apelação']],
  ]),

  ...artigo(90.1, [
    ['', 'As disposições desta Lei [[não se aplicam]] no âmbito da [[Justiça Militar]].',
      ['aplicam-se', 'Justiça Federal', 'Justiça Eleitoral']],
  ], [
    [[], 'Na Justiça Militar, a exclusão da Lei nº 9.099/1995 é [[total]]: alcança também a transação penal e a suspensão do processo.\nO artigo foi incluído pela Lei nº [[9.839/1999]].',
      ['parcial', '10.259/2001', '11.313/2006']],
  ]),

  ...artigo(91, [
    ['', 'Nos casos em que esta Lei passa a exigir [[representação]] para a propositura da ação penal pública, o ofendido ou seu [[representante legal]] será intimado para oferecê-la no prazo de [[trinta dias]], sob pena de [[decadência]].',
      ['fiança', 'defensor público', 'dez dias', 'reincidência']],
    ['', 'o [[ofendido]] ou seu representante legal será [[intimado]] para oferecê-la no prazo de trinta dias, sob pena de decadência.',
      ['acusado', 'preso', 'multado']],
  ], [
    [[], 'A intimação prevista neste artigo dá ao ofendido [[trinta dias]] para representar.\nSe ele não se manifestar, ocorre a [[decadência]].',
      ['dez dias', 'seis meses', 'reincidência']],
  ]),

  ...artigo(92, [
    ['', 'Aplicam-se [[subsidiariamente]] as disposições dos Códigos [[Penal e de Processo Penal]], no que não forem [[incompatíveis]] com esta Lei.',
      ['exclusivamente', 'Civil e de Processo Civil', 'semelhantes']],
  ], [
    [[], 'O Código de Processo Penal completa a Lei nº 9.099/1995 de forma [[subsidiária]].\nA regra do Código só entra se for [[compatível]] com a lei dos Juizados.',
      ['exclusiva', 'prioritária', 'contrária']],
  ]),
]
