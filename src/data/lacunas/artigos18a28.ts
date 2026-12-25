import { exerciciosDoArtigo as artigo } from './construtor'

export const ARTIGOS_18_A_28 = [
  ...artigo(18, [
    ['caput', 'Caberá pedido de [[uniformização de interpretação de lei]] quando houver divergência entre decisões proferidas por [[Turmas Recursais]] sobre questões de direito [[material]].',
      ['reexame necessário', 'juízes leigos', 'processual', 'probatório']],
    ['§ 1º', 'O pedido fundado em divergência entre Turmas do [[mesmo Estado]] será julgado em [[reunião conjunta]] das Turmas em conflito, sob a presidência de [[desembargador]] indicado pelo [[Tribunal de Justiça]].',
      ['ministro', 'Superior Tribunal de Justiça', 'sessão reservada']],
    ['§ 2º', 'No caso do § 1º, a reunião de juízes domiciliados em [[cidades diversas]] poderá ser feita por [[meio eletrônico]].',
      ['países diversos', 'carta precatória', 'correspondência oficial']],
    ['§ 3º', 'Quando as Turmas de [[diferentes Estados]] derem a lei federal interpretações divergentes, ou quando a decisão proferida estiver em [[contrariedade]] com súmula do [[Superior Tribunal de Justiça]], o pedido será por este julgado.',
      ['Supremo Tribunal Federal', 'diferentes comarcas', 'conformidade', 'Tribunal de Justiça']],
  ], [
    [[1, 2], 'Caberá pedido de uniformização de interpretação de lei quando houver divergência entre decisões proferidas por Turmas Recursais sobre questões de direito [[material]].\nQuando a divergência ocorrer entre Turmas do mesmo Estado, o pedido será julgado em reunião [[conjunta]].',
      ['processual', 'probatório', 'reservada']],
    [[3, 4], 'A reunião conjunta ocorrerá sob a presidência de desembargador indicado pelo Tribunal de [[Justiça]].\nA reunião de juízes domiciliados em cidades diversas poderá ocorrer por meio [[eletrônico]].',
      ['Contas', 'postal', 'impresso']],
    [[5], 'Quando Turmas de diferentes Estados derem à lei federal interpretações divergentes, o pedido será julgado pelo [[Superior Tribunal de Justiça]].',
      ['Supremo Tribunal Federal', 'Tribunal de Justiça', 'Conselho Nacional de Justiça']],
    [[6], 'O pedido também será julgado pelo tribunal que editou a súmula quando a decisão proferida estiver em contrariedade com súmula do [[Superior Tribunal de Justiça]].',
      ['Tribunal Superior do Trabalho', 'Tribunal de Justiça', 'Tribunal Regional Federal']],
  ]),

  ...artigo(19, [
    ['caput', 'Quando a orientação acolhida pelas [[Turmas de Uniformização]] de que trata o § 1º do art. 18 contrariar [[súmula]] do Superior Tribunal de Justiça, a [[parte interessada]] poderá provocar a manifestação deste, que [[dirimirá a divergência]].',
      ['Varas da Fazenda Pública', 'portaria', 'Defensoria Pública', 'arquivará o pedido']],
    ['§ 1º', 'Eventuais pedidos de uniformização fundados em questões [[idênticas]] e recebidos subsequentemente em quaisquer das Turmas Recursais ficarão [[retidos nos autos]], aguardando pronunciamento do [[Superior Tribunal de Justiça]].',
      ['Supremo Tribunal Federal', 'arquivados', 'distintas']],
    ['§ 2º', 'presente a [[plausibilidade]] do direito invocado e havendo fundado receio de dano de difícil reparação, poderá o [[relator]] conceder, [[de ofício]] ou a requerimento do interessado, medida liminar determinando a [[suspensão]] dos processos nos quais a controvérsia esteja estabelecida.',
      ['inexistência', 'conciliador', 'mediante caução', 'extinção']],
    ['§ 3º', 'Se necessário, o relator pedirá [[informações]] ao Presidente da Turma Recursal ou Presidente da Turma de Uniformização e, nos casos previstos em lei, ouvirá o [[Ministério Público]], no prazo de [[5 (cinco)]] dias.',
      ['15 (quinze)', '10 (dez)', 'Conselho Nacional de Justiça', 'laudo técnico']],
    ['§ 5º', 'o relator incluirá o pedido em [[pauta]] na sessão, com [[preferência]] sobre todos os demais feitos, ressalvados os processos com [[réus presos]], os habeas corpus e os [[mandados de segurança]].',
      ['diligência', 'precatórios', 'prejuízo']],
    ['§ 6º', 'Publicado o [[acórdão]] respectivo, os pedidos retidos referidos no § 1º serão apreciados pelas [[Turmas Recursais]], que poderão exercer juízo de [[retratação]] ou os declararão [[prejudicados]], se veicularem tese não acolhida pelo Superior Tribunal de Justiça.',
      ['Varas de origem', 'edital', 'procedentes']],
  ], [
    [[1, 5], 'Quando a orientação acolhida pelas Turmas de Uniformização contrariar súmula do STJ, a parte interessada poderá provocar a manifestação deste, que [[dirimirá a divergência]].\nPara a concessão da medida liminar, deverá estar presente a plausibilidade do direito invocado e fundado receio de dano de difícil [[reparação]].',
      ['anulará a súmula', 'arquivará o pedido', 'comprovação']],
    [[2, 6], 'Os pedidos de uniformização fundados em questões idênticas e recebidos posteriormente em quaisquer das Turmas Recursais ficarão [[retidos nos autos]].\nA medida liminar poderá ser concedida de ofício ou a requerimento do [[interessado]].',
      ['arquivados', 'conciliador', 'extintos sem julgamento']],
    [[3, 4], 'Os pedidos retidos aguardarão o pronunciamento do [[Superior Tribunal de Justiça]].\nO relator poderá conceder medida liminar determinando a [[suspensão dos processos]] nos quais a controvérsia esteja estabelecida.',
      ['Supremo Tribunal Federal', 'extinção dos processos', 'Tribunal de Justiça']],
    [[7, 8], 'Se necessário, o relator pedirá informações ao Presidente da Turma Recursal ou ao Presidente da Turma de [[Uniformização]].\nNos casos previstos em lei, o Ministério Público será ouvido no prazo de [[5 dias]].',
      ['Conciliação', '10 dias', '15 dias']],
    [[9, 10], 'Após os prazos previstos nos §§ 3º e 4º, o relator incluirá o pedido em pauta com preferência sobre os demais [[feitos]].\nA preferência não prejudica os processos com réus presos, os habeas corpus e os [[mandados de segurança]].',
      ['relatores', 'precatórios', 'recursos adesivos']],
    [[11, 12], 'Publicado o acórdão, os pedidos retidos serão apreciados pelas [[Turmas Recursais]].\nElas poderão exercer juízo de [[retratação]] ou declararão os pedidos prejudicados, se veicularem tese não acolhida pelo STJ.',
      ['Varas da Fazenda Pública', 'Câmaras Cíveis', 'equidade']],
  ]),

  ...artigo(20, [
    ['', 'Os [[Tribunais de Justiça]], o Superior Tribunal de Justiça e o [[Supremo Tribunal Federal]], no âmbito de suas [[competências]], expedirão [[normas]] regulamentando os procedimentos a serem adotados para o processamento e o julgamento do pedido de uniformização e do recurso extraordinário.',
      ['Tribunais de Contas', 'Conselho Nacional de Justiça', 'sentenças']],
    ['', 'expedirão normas regulamentando os procedimentos a serem adotados para o processamento e o julgamento do pedido de [[uniformização]] e do [[recurso extraordinário]].',
      ['reexame necessário', 'intervenção', 'recurso especial']],
  ], [
    [[1, 2], 'Os Tribunais de Justiça, o Superior Tribunal de Justiça e o Supremo Tribunal Federal expedirão normas no âmbito de suas respectivas [[competências]].\nAs normas regulamentarão os procedimentos adotados para o processamento e julgamento do pedido de [[uniformização]].',
      ['comarcas', 'intervenção', 'reconsideração']],
    [[3], 'Também serão regulamentados os procedimentos do recurso [[extraordinário]].',
      ['especial', 'ordinário', 'adesivo']],
  ]),

  ...artigo(21, [
    ['', 'O [[recurso extraordinário]], para os efeitos desta Lei, será processado e julgado segundo o estabelecido no art. [[19]], além da observância das normas do [[Regimento]].',
      ['recurso especial', '13', '18', 'Código Penal']],
  ], [
    [[1, 2], 'O recurso extraordinário será processado e julgado segundo o estabelecido no artigo [[19]].\nTambém deverão ser observadas as normas do [[Regimento]].',
      ['4º', '13', 'Código Civil']],
  ]),

  ...artigo(22, [
    ['', 'Os Juizados Especiais da Fazenda Pública serão instalados no prazo de até [[2 (dois) anos]] da vigência desta Lei, podendo haver o aproveitamento [[total ou parcial]] das estruturas das atuais [[Varas da Fazenda Pública]].',
      ['5 (cinco) anos', '6 (seis) meses', 'exclusivamente parcial', 'Varas de Família']],
  ], [
    [[1], 'Os Juizados Especiais da Fazenda Pública deveriam ser instalados no prazo de até [[2 anos]] da vigência da lei.',
      ['5 anos', '6 meses', '1 ano']],
    [[2], 'Poderá haver aproveitamento total ou parcial das estruturas das atuais Varas da [[Fazenda Pública]].',
      ['Infância e Juventude', 'Justiça Federal', 'Família']],
  ]),

  ...artigo(23, [
    ['', 'Os Tribunais de Justiça poderão [[limitar]], por até [[5 (cinco) anos]], a partir da [[entrada em vigor]] desta Lei, a competência dos Juizados Especiais da Fazenda Pública, atendendo à necessidade da organização dos serviços [[judiciários e administrativos]].',
      ['ampliar', '2 (dois) anos', '10 (dez) anos', 'legislativos e fiscais']],
  ], [
    [[1, 2, 3], 'Os Tribunais de Justiça poderão limitar a competência dos Juizados Especiais da Fazenda Pública por até [[5 anos]].\nA limitação será contada a partir da entrada em vigor da [[lei]].\nA medida poderá atender à necessidade de organização dos serviços judiciários e [[administrativos]].',
      ['2 anos', 'sentença', 'legislativos']],
  ]),

  ...artigo(24, [
    ['', '[[Não serão]] remetidas aos Juizados Especiais da Fazenda Pública as demandas ajuizadas até a data de sua [[instalação]], assim como as ajuizadas fora do Juizado Especial por força do disposto no art. [[23]].',
      ['Serão', 'regulamentação', '22', '25']],
  ], [
    [[1, 2], 'Não serão remetidas aos Juizados Especiais da Fazenda Pública as demandas ajuizadas até a data de sua [[instalação]].\nTambém não serão remetidas as demandas ajuizadas fora do Juizado por força do disposto no artigo [[23]].',
      ['regulamentação', '21', '26']],
  ]),

  ...artigo(25, [
    ['', 'Competirá aos [[Tribunais de Justiça]] prestar o suporte [[administrativo]] necessário ao funcionamento dos Juizados Especiais.',
      ['Tribunais de Contas', 'Municípios', 'pericial', 'policial']],
  ], [
    [[1], 'Competirá aos Tribunais de Justiça prestar o suporte [[administrativo]] necessário ao funcionamento dos Juizados Especiais.',
      ['pericial', 'policial', 'legislativo']],
    [[2], 'A responsabilidade pelo suporte administrativo é dos [[Tribunais de Justiça]].',
      ['Tribunais de Contas', 'Municípios', 'Governos estaduais']],
  ]),

  ...artigo(26, [
    ['', 'O disposto no art. [[16]] aplica-se aos Juizados Especiais [[Federais]] instituídos pela Lei nº [[10.259, de 12 de julho de 2001]].',
      ['13', '18', 'Criminais', '9.099, de 26 de setembro de 1995']],
  ], [
    [[1, 2], 'O disposto no artigo [[16]] também se aplica aos Juizados Especiais Federais.\nOs Juizados Especiais Federais mencionados foram instituídos pela Lei nº [[10.259/2001]].',
      ['11', '17', '9.099/1995', '13.105/2015']],
  ]),

  ...artigo(27, [
    ['', 'Aplica-se [[subsidiariamente]] o disposto nas Leis nºs 5.869, de 11 de janeiro de 1973 – [[Código de Processo Civil]], [[9.099, de 26 de setembro de 1995]], e 10.259, de 12 de julho de 2001.',
      ['exclusivamente', 'Código Civil', '6.830, de 22 de setembro de 1980']],
  ], [
    [[1, 3], 'Aplica-se subsidiariamente o disposto nas Leis nº 5.869, de 11 de janeiro de 1973, 9.099, de 26 de setembro de 1995, e [[10.259/2001]].\nA Lei nº 9.099/1995 dispõe sobre os Juizados Especiais [[Cíveis e Criminais]].',
      ['6.830/1980', '12.016/2009', 'Federais']],
    [[2], 'A aplicação das demais leis mencionadas no artigo ocorre de maneira [[subsidiária]].',
      ['exclusiva', 'prioritária', 'facultativa']],
  ]),

  ...artigo(28, [
    ['', 'Esta Lei entra em vigor após decorridos [[6 (seis) meses]] de sua [[publicação oficial]].',
      ['45 (quarenta e cinco) dias', '1 (um) ano', 'sanção presidencial']],
  ], [
    [[1, 2], 'A Lei nº 12.153/2009 entrou em vigor após decorridos [[6 meses]] de sua publicação oficial.\nA regra de [[vigência]] encontra-se no artigo 28.',
      ['90 dias', '1 ano', 'competência']],
  ]),
]
