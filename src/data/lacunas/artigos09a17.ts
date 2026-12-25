import { exerciciosDoArtigo as artigo } from './construtor'

export const ARTIGOS_09_A_17 = [
  ...artigo(9, [
    ['', 'A [[entidade ré]] [[deverá]] fornecer ao Juizado a documentação de que disponha para o esclarecimento da causa, apresentando-a até a instalação da audiência de [[conciliação]].',
      ['parte autora', 'poderá', 'instrução e julgamento']],
    ['', 'A entidade ré deverá fornecer ao Juizado a documentação de que [[disponha]] para o [[esclarecimento da causa]], apresentando-a até a [[instalação]] da audiência de conciliação.',
      ['discorde', 'cálculo da condenação', 'conclusão']],
  ], [
    [[1, 2], 'A entidade ré deverá fornecer ao Juizado a documentação de que [[disponha]].\nA documentação deverá ser destinada ao esclarecimento da [[causa]].',
      ['discorde', 'sentença', 'testemunha']],
    [[3, 4], 'A apresentação dos documentos deverá ocorrer até a instalação da audiência de [[conciliação]].\nA obrigação de apresentar a documentação é atribuída à entidade [[ré]].',
      ['instrução e julgamento', 'autora', 'interveniente']],
  ]),

  ...artigo(10, [
    ['', 'Para efetuar o [[exame técnico]] necessário à conciliação ou ao julgamento da causa, o juiz nomeará pessoa [[habilitada]], que apresentará o [[laudo]] até [[5 (cinco)]] dias antes da audiência.',
      ['10 (dez)', '15 (quinze)', 'concursada', 'orçamento']],
    ['', 'Para efetuar o exame técnico necessário à [[conciliação]] ou ao [[julgamento]] da causa, o [[juiz]] nomeará pessoa habilitada, que apresentará o laudo até 5 (cinco) dias [[antes]] da audiência.',
      ['conciliador', 'depois', 'arquivamento']],
  ], [
    [[1, 2], 'Para efetuar o exame técnico necessário à conciliação ou ao julgamento da causa, o juiz nomeará pessoa [[habilitada]].\nA pessoa nomeada deverá apresentar o [[laudo]].',
      ['indicada pelo réu', 'concursada', 'recurso']],
    [[3, 4], 'O laudo deverá ser apresentado até [[5 dias]] antes da audiência.\nO exame técnico poderá ser necessário tanto para a conciliação quanto para o [[julgamento]].',
      ['10 dias', '15 dias', '48 horas', 'precatório']],
    [[5], 'A existência de exame técnico não é, isoladamente, uma proibição de processamento da causa nos Juizados, pois o artigo 10 admite a nomeação de pessoa [[habilitada]].',
      ['concursada', 'suspeita', 'indicada pelo réu']],
  ]),

  ...artigo(11, [
    ['', 'Nas causas de que trata esta Lei, [[não haverá]] [[reexame necessário]].',
      ['haverá', 'poderá haver', 'recurso voluntário', 'audiência de conciliação']],
  ], [
    [[1], 'Nas causas submetidas à Lei nº 12.153/2009, não haverá [[reexame necessário]].',
      ['recurso', 'execução', 'conciliação']],
    [[2], 'A sentença proferida contra a Fazenda Pública no âmbito desses Juizados não depende de [[remessa necessária]] para produzir seus efeitos.',
      ['fundamentação', 'publicação', 'intimação das partes']],
    [[3], 'A regra de [[inexistência]] do reexame necessário encontra-se no artigo 11.',
      ['obrigatoriedade', 'facultatividade', 'admissibilidade']],
  ]),

  ...artigo(12, [
    ['', 'O cumprimento do acordo ou da sentença, com [[trânsito em julgado]], que imponham obrigação de fazer, não fazer ou entrega de [[coisa certa]], será efetuado mediante [[ofício do juiz]] à autoridade citada para a causa, com cópia da sentença ou do acordo.',
      ['reexame necessário', 'quantia certa', 'mandado de citação', 'precatório']],
    ['', 'O cumprimento do acordo ou da sentença, com trânsito em julgado, que imponham obrigação de [[fazer, não fazer]] ou entrega de coisa certa, será efetuado mediante ofício do juiz à [[autoridade citada para a causa]], com [[cópia]] da sentença ou do acordo.',
      ['pagar quantia', 'chefia do Poder Executivo', 'minuta']],
  ], [
    [[1, 2], 'O cumprimento do acordo ou da sentença deverá ocorrer após o [[trânsito em julgado]].\nO artigo trata das obrigações de fazer, não fazer ou entrega de [[coisa certa]].',
      ['reexame necessário', 'prazo de 60 dias', 'quantia certa']],
    [[3, 4], 'O cumprimento será efetuado mediante [[ofício do juiz]] à autoridade citada para a causa.\nO ofício deverá ser acompanhado de cópia da [[sentença ou do acordo]].',
      ['precatório', 'mandado de segurança', 'petição inicial', 'contestação']],
    [[5], 'O cumprimento dessas obrigações é dirigido à autoridade [[citada para a causa]].',
      ['policial competente', 'indicada pelo autor', 'hierarquicamente superior']],
  ]),

  ...artigo(13, [
    ['caput e I', 'Tratando-se de obrigação de pagar [[quantia certa]], após o [[trânsito em julgado]] da decisão, o pagamento será efetuado:\nno prazo máximo de [[60 (sessenta)]] dias, contado da [[entrega da requisição]] do juiz à autoridade citada para a causa, independentemente de precatório',
      ['30 (trinta)', '90 (noventa)', 'publicação da sentença', 'coisa certa']],
    ['I e II', 'no prazo máximo de 60 (sessenta) dias, contado da entrega da requisição do juiz à [[autoridade citada para a causa]], independentemente de precatório, na hipótese do § 3º do art. 100 da Constituição Federal; ou\nmediante precatório, caso o montante da condenação [[exceda]] o valor definido como obrigação de [[pequeno valor]].',
      ['chefia do Poder Executivo', 'não exceda', 'médio valor']],
    ['§ 1º', 'Desatendida a requisição judicial, o juiz, [[imediatamente]], determinará o [[sequestro]] do numerário suficiente ao cumprimento da decisão, [[dispensada]] a audiência da Fazenda Pública.',
      ['após 30 dias', 'arresto', 'obrigatória', 'parcelamento']],
    ['§ 2º', 'As obrigações definidas como de pequeno valor a serem pagas independentemente de precatório terão como limite o que for estabelecido na [[lei do respectivo ente da Federação]].',
      ['lei complementar federal', 'Constituição Estadual', 'resolução do Tribunal de Justiça']],
    ['§ 3º', 'Até que se dê a publicação das leis de que trata o § 2º, os valores serão:\n[[40 (quarenta)]] salários mínimos, quanto aos Estados e ao Distrito Federal;\n[[30 (trinta)]] salários mínimos, quanto aos Municípios.',
      ['60 (sessenta)', '20 (vinte)', '50 (cinquenta)']],
    ['§ 4º', 'São [[vedados]] o [[fracionamento]], a repartição ou a quebra do valor da [[execução]], de modo que o pagamento se faça, em parte, na forma estabelecida no inciso I do caput e, em parte, mediante expedição de precatório, bem como a expedição de precatório [[complementar ou suplementar]] do valor pago.',
      ['permitidos', 'reajuste', 'causa']],
    ['§ 5º', 'Se o valor da execução [[ultrapassar]] o estabelecido para pagamento independentemente do precatório, o pagamento far-se-á, sempre, por meio do precatório, sendo [[facultada]] à parte exequente a [[renúncia]] ao crédito do valor [[excedente]], para que possa optar pelo pagamento do saldo sem o precatório.',
      ['vedada', 'cessão', 'incontroverso']],
    ['§ 6º', 'O saque do valor depositado poderá ser feito pela parte autora, [[pessoalmente]], em [[qualquer agência]] do banco depositário, independentemente de [[alvará]].',
      ['somente por advogado', 'uma única agência', 'depósito']],
    ['§ 7º', 'O saque por meio de [[procurador]] somente poderá ser feito na [[agência destinatária]] do depósito, mediante procuração [[específica]], com [[firma reconhecida]], da qual constem o valor originalmente depositado e sua procedência.',
      ['geral', 'agência mais próxima', 'alvará judicial']],
  ], [
    [[1, 2], 'Tratando-se de obrigação de pagar quantia certa, o pagamento ocorrerá após o [[trânsito em julgado]] da decisão.\nO pagamento independentemente de precatório deverá ocorrer no prazo máximo de [[60 dias]].',
      ['30 dias', '90 dias', 'reexame necessário']],
    [[3, 4], 'O prazo de 60 dias será contado da entrega da requisição do juiz à autoridade [[citada para a causa]].\nCaso o montante da condenação exceda o valor definido como obrigação de pequeno valor, o pagamento será realizado mediante [[precatório]].',
      ['policial competente', 'alvará', 'depósito recursal']],
    [[5, 7], 'Desatendida a requisição judicial, o juiz determinará imediatamente o [[sequestro]] do numerário suficiente ao cumprimento da decisão.\nO limite da obrigação de pequeno valor será aquele estabelecido na lei do respectivo ente da [[Federação]].',
      ['arresto', 'protesto', 'administração indireta']],
    [[6, 10], 'Para determinar o sequestro previsto no § 1º, fica dispensada a audiência da [[Fazenda Pública]].\nÉ vedado o fracionamento, a repartição ou a quebra do valor da [[execução]].',
      ['Defensoria Pública', 'Turma Recursal', 'causa']],
    [[8, 9], 'Até a publicação das leis específicas, o limite será de [[40 salários mínimos]] para os Estados e o Distrito Federal.\nAté a publicação das leis específicas, o limite será de [[30 salários mínimos]] para os Municípios.',
      ['60 salários mínimos', '20 salários mínimos', '50 salários mínimos']],
    [[11, 13], 'É vedada a expedição de precatório complementar ou suplementar do valor [[pago]].\nÉ facultada à parte exequente a renúncia ao crédito do valor [[excedente]], para optar pelo pagamento do saldo sem precatório.',
      ['principal', 'incontroverso', 'atualizado']],
    [[12, 14], 'Se o valor da execução ultrapassar o limite da obrigação de pequeno valor, o pagamento será realizado sempre por meio de [[precatório]].\nO saque do valor depositado poderá ser feito pela parte autora, pessoalmente, em qualquer agência do banco depositário, independentemente de [[alvará]].',
      ['requisição simples', 'sequestro', 'depósito']],
    [[15, 16], 'O saque por procurador deverá ser realizado na agência destinatária do depósito, mediante procuração [[específica]].\nA procuração deverá conter firma reconhecida, o valor originalmente depositado e sua [[procedência]].',
      ['geral', 'verbal', 'atualização']],
  ]),

  ...artigo(14, [
    ['', 'Os Juizados Especiais da Fazenda Pública serão instalados pelos [[Tribunais de Justiça]] dos Estados e do Distrito Federal.\nPoderão ser instalados Juizados Especiais [[Adjuntos]], cabendo ao Tribunal designar a [[Vara]] onde funcionará.',
      ['Tribunais Regionais Federais', 'Substitutos', 'Turma Recursal', 'Governadores']],
  ], [
    [[1, 3], 'Os Juizados Especiais da Fazenda Pública serão instalados pelos [[Tribunais de Justiça]].\nPoderão ser instalados Juizados Especiais [[Adjuntos]].',
      ['Tribunais Regionais Federais', 'Governadores', 'Substitutos', 'Recursais']],
    [[2, 4], 'A instalação compete aos Tribunais de Justiça dos Estados e do [[Distrito Federal]].\nCaberá ao Tribunal designar a [[Vara]] onde funcionará o Juizado Especial Adjunto.',
      ['Conselho Nacional de Justiça', 'Município', 'Turma Recursal']],
  ]),

  ...artigo(15, [
    ['caput', 'Serão [[designados]], na forma da [[legislação dos Estados e do Distrito Federal]], conciliadores e juízes leigos dos Juizados Especiais da Fazenda Pública, observadas as atribuições previstas nos arts. 22, 37 e 40 da Lei nº [[9.099, de 26 de setembro de 1995]].',
      ['eleitos', 'legislação federal', '10.259, de 12 de julho de 2001']],
    ['§ 1º', 'Os conciliadores e juízes leigos são [[auxiliares da Justiça]], recrutados, os primeiros, [[preferentemente]], entre os bacharéis em Direito, e os segundos, entre advogados com mais de [[2 (dois)]] anos de experiência.',
      ['servidores efetivos', 'exclusivamente', '5 (cinco)', '3 (três)']],
    ['§ 1º', 'recrutados, os primeiros, preferentemente, entre os [[bacharéis em Direito]], e os segundos, entre [[advogados]] com mais de 2 (dois) anos de experiência.',
      ['estudantes de Direito', 'defensores públicos', 'juízes aposentados']],
    ['§ 2º', 'Os [[juízes leigos]] ficarão impedidos de exercer a advocacia perante [[todos]] os Juizados Especiais da Fazenda Pública instalados em [[território nacional]], [[enquanto no desempenho]] de suas funções.',
      ['conciliadores', 'alguns', 'sua comarca', 'até dois anos após o término']],
  ], [
    [[1, 2], 'Serão designados conciliadores e juízes leigos dos Juizados Especiais da Fazenda Pública, na forma da legislação dos Estados e do [[Distrito Federal]].\nOs conciliadores e juízes leigos são considerados auxiliares da [[Justiça]].',
      ['Conselho Nacional de Justiça', 'Município', 'Procuradoria', 'Defensoria Pública']],
    [[3, 4], 'Os conciliadores serão recrutados, preferentemente, entre os [[bacharéis em Direito]].\nOs juízes leigos serão recrutados entre advogados com mais de [[2 anos]] de experiência.',
      ['estudantes de Direito', '5 anos', '3 anos']],
    [[5, 6], 'Os juízes leigos ficarão impedidos de exercer a advocacia perante todos os Juizados Especiais da Fazenda Pública instalados em território [[nacional]].\nO impedimento de exercer a advocacia perante esses Juizados ocorrerá enquanto estiverem no desempenho de suas [[funções]].',
      ['estadual', 'municipal', 'atividades privadas']],
  ]),

  ...artigo(16, [
    ['caput', 'Cabe ao [[conciliador]], sob a supervisão do [[juiz]], conduzir a audiência de [[conciliação]].',
      ['juiz leigo', 'Ministério Público', 'instrução e julgamento']],
    ['§ 1º', '[[Poderá]] o conciliador, para fins de encaminhamento da [[composição amigável]], ouvir as partes e [[testemunhas]] sobre os contornos [[fáticos]] da controvérsia.',
      ['Não poderá', 'jurídicos', 'sentença', 'peritos']],
    ['§ 2º', 'Não obtida a conciliação, caberá ao [[juiz]] presidir a [[instrução do processo]], podendo [[dispensar]] novos depoimentos, se entender suficientes para o julgamento da causa os esclarecimentos já constantes dos autos, e não houver [[impugnação das partes]].',
      ['conciliador', 'repetir', 'execução da sentença']],
  ], [
    [[1, 2], 'Cabe ao conciliador conduzir a audiência de [[conciliação]].\nA condução da audiência será realizada sob a supervisão do [[juiz]].',
      ['instrução e julgamento', 'juiz leigo', 'escrivão']],
    [[3, 4], 'Para encaminhar a composição amigável, o conciliador poderá ouvir as partes e [[testemunhas]].\nA oitiva versará sobre os contornos fáticos da [[controvérsia]].',
      ['peritos', 'sentença', 'legislação']],
    [[5, 6], 'Não obtida a conciliação, caberá ao juiz presidir a [[instrução do processo]].\nO juiz poderá dispensar novos depoimentos se considerar suficientes os esclarecimentos já constantes dos [[autos]].',
      ['execução da sentença', 'Turma Recursal', 'memoriais']],
    [[7], 'A dispensa de novos depoimentos depende de não haver [[impugnação das partes]].',
      ['advogado constituído', 'prova documental', 'acordo parcial']],
  ]),

  ...artigo(17, [
    ['caput', 'As Turmas Recursais do Sistema dos Juizados Especiais são compostas por juízes em exercício no [[primeiro grau]] de jurisdição, na forma da legislação dos Estados e do Distrito Federal, com mandato de [[2 (dois)]] anos, e integradas, [[preferencialmente]], por juízes do Sistema dos Juizados Especiais.',
      ['segundo grau', '3 (três)', '4 (quatro)', 'exclusivamente']],
    ['§§ 1º e 2º', 'A designação dos juízes das Turmas Recursais obedecerá aos critérios de [[antiguidade e merecimento]].\nNão será permitida a [[recondução]], salvo quando não houver [[outro juiz]] na sede da Turma Recursal.',
      ['sorteio e rodízio', 'remoção', 'desembargador']],
  ], [
    [[1, 2], 'As Turmas Recursais são compostas por juízes em exercício no [[primeiro grau de jurisdição]].\nOs juízes das Turmas Recursais terão mandato de [[2 anos]].',
      ['segundo grau de jurisdição', '3 anos', '4 anos']],
    [[3, 4], 'As Turmas Recursais serão integradas, preferencialmente, por juízes do Sistema dos [[Juizados Especiais]].\nA designação dos juízes obedecerá aos critérios de antiguidade e [[merecimento]].',
      ['Tribunais Superiores', 'sorteio', 'idade']],
    [[5], 'Não será permitida a [[recondução]], salvo quando não houver outro juiz na sede da Turma Recursal.',
      ['remoção', 'promoção', 'convocação']],
  ]),
]
