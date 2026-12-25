import { exerciciosDoArtigo, type Linha, type LinhaFixacao } from '../lacunas/construtor'

const artigo = (n: number, literais: Linha[], fixacao: LinhaFixacao[]) => exerciciosDoArtigo(n, literais, fixacao, '9099-')

export const ARTIGOS_60_A_76 = [
  ...artigo(60, [
    ['caput', 'O Juizado Especial Criminal, provido por juízes [[togados ou togados e leigos]], tem competência para a [[conciliação]], o julgamento e a [[execução]] das infrações penais de menor potencial ofensivo, respeitadas as regras de [[conexão e continência]].',
      ['exclusivamente togados', 'investigação', 'prevenção e distribuição']],
    ['caput', 'O Juizado Especial Criminal, provido por juízes togados ou togados e leigos, tem competência para a conciliação, o [[julgamento]] e a execução das infrações penais de [[menor potencial ofensivo]], respeitadas as regras de conexão e continência.',
      ['indiciamento', 'médio potencial ofensivo', 'ação penal privada']],
    ['parágrafo único', 'Na reunião de processos, perante o [[juízo comum]] ou o [[tribunal do júri]], decorrentes da aplicação das regras de conexão e continência, observar-se-ão os institutos da [[transação penal]] e da composição dos danos civis.',
      ['juizado cível', 'tribunal de contas', 'colaboração premiada']],
  ], [
    [[], 'Se uma infração de menor potencial ofensivo for julgada no tribunal do júri por conexão, continuam cabíveis a [[transação penal]] e a composição dos danos civis.\nO Juizado não se limita a conciliar e julgar: também tem competência para a [[execução]].',
      ['prisão temporária', 'colaboração premiada', 'investigação policial']],
  ]),

  ...artigo(61, [
    ['', 'Consideram-se infrações penais de menor potencial ofensivo, para os efeitos desta Lei, as [[contravenções penais]] e os [[crimes]] a que a lei comine pena [[máxima]] não superior a [[2 (dois) anos]], cumulada ou não com multa.',
      ['mínima', '1 (um) ano', '4 (quatro) anos', 'infrações administrativas']],
    ['', 'as contravenções penais e os crimes a que a lei comine pena máxima [[não superior]] a 2 (dois) anos, [[cumulada ou não]] com [[multa]].',
      ['igual ou superior', 'desde que não cumulada', 'fiança', 'reparação do dano']],
  ], [
    [[], 'O que define o menor potencial ofensivo do crime é a pena [[máxima]] cominada.\nA previsão de multa, além da prisão, [[não afasta]] a competência do Juizado.\nAlém dos crimes dentro do limite, a lei inclui as [[contravenções penais]].',
      ['mínima', 'afasta', 'infrações administrativas']],
    [[], 'Um crime com pena de 1 a 3 anos fica [[fora]] do conceito de menor potencial ofensivo, porque a pena máxima passa de [[2 anos]].',
      ['dentro', '3 anos', '4 anos', '5 anos']],
  ]),

  ...artigo(62, [
    ['', 'O processo perante o Juizado Especial orientar-se-á pelos critérios da oralidade, [[simplicidade]], informalidade, economia processual e celeridade, objetivando, sempre que possível, a [[reparação dos danos]] sofridos pela vítima e a aplicação de pena [[não privativa de liberdade]].',
      ['formalidade', 'publicidade', 'punição exemplar', 'privativa de liberdade']],
    ['', 'O processo perante o Juizado Especial orientar-se-á pelos critérios da [[oralidade]], simplicidade, informalidade, economia processual e celeridade, objetivando, [[sempre que possível]], a reparação dos danos sofridos pela [[vítima]] e a aplicação de pena não privativa de liberdade.',
      ['solenidade', 'obrigatoriamente', 'sociedade']],
    ['', 'O processo perante o Juizado Especial orientar-se-á pelos critérios da oralidade, simplicidade, informalidade, [[economia processual]] e celeridade',
      ['verdade formal', 'publicidade', 'instrumentalidade']],
  ], [
    [[], 'A Lei nº 13.603/2018 acrescentou a [[simplicidade]] aos critérios do processo.\nSempre que possível, busca-se aplicar pena [[não privativa]] de liberdade.',
      ['celeridade', 'oralidade', 'exclusivamente privativa']],
  ]),

  ...artigo(63, [
    ['', 'A competência do Juizado será determinada pelo [[lugar]] em que foi [[praticada]] a [[infração penal]].',
      ['dia', 'registrada', 'ação civil']],
    ['', 'A [[competência]] do Juizado será determinada pelo [[lugar em que foi praticada]] a infração penal.',
      ['composição', 'domicílio de quem sofreu', 'lugar em que foi registrada']],
  ], [
    [[], 'Se a infração foi praticada em uma cidade e a vítima mora em outra, a competência é do Juizado do lugar da [[prática da infração]].\nO artigo não adota como critério o [[domicílio]] do autor do fato nem o da vítima.',
      ['residência da vítima', 'lavratura do termo', 'depoimento']],
  ]),

  ...artigo(64, [
    ['', 'Os atos processuais serão [[públicos]] e poderão realizar-se em horário [[noturno]] e em [[qualquer dia da semana]], conforme dispuserem as normas de [[organização judiciária]].',
      ['sigilosos', 'comercial', 'dias úteis, apenas', 'execução penal']],
    ['', 'Os [[atos processuais]] serão públicos e [[poderão]] realizar-se em horário noturno e em qualquer dia da semana',
      ['inquéritos policiais', 'não poderão', 'deverão']],
  ], [
    [[], 'É permitido realizar ato processual [[à noite]], se assim dispuserem as normas de organização judiciária.\nA regra quanto ao acesso aos atos é a [[publicidade]].',
      ['sem intimação', 'restrição', 'confidencialidade']],
  ]),

  ...artigo(65, [
    ['caput', 'Os atos processuais serão [[válidos]] sempre que preencherem as [[finalidades]] para as quais foram realizados, atendidos os critérios indicados no art. [[62]] desta Lei.',
      ['nulos', 'solenidades', '66', '81']],
    ['§ 1º', 'Não se pronunciará qualquer [[nulidade]] sem que tenha havido [[prejuízo]].',
      ['sentença', 'recurso', 'requerimento']],
    ['§ 2º', 'A prática de atos processuais em [[outras comarcas]] poderá ser solicitada por [[qualquer meio hábil]] de comunicação.',
      ['outros países', 'meio exclusivamente escrito', 'segunda instância']],
    ['§ 3º', 'Serão objeto de registro [[escrito]] exclusivamente os atos havidos por [[essenciais]]. Os atos realizados em audiência de instrução e julgamento [[poderão]] ser gravados em fita magnética ou equivalente.',
      ['fotográfico', 'sigilosos', 'não poderão']],
  ], [
    [[], 'O ato que cumpriu a sua [[finalidade]] é válido, mesmo sem forma solene.\nSem [[prejuízo]], não se declara nulidade.',
      ['publicação', 'dolo', 'recurso']],
  ]),

  ...artigo(66, [
    ['caput', 'A citação será [[pessoal]] e far-se-á no [[próprio Juizado]], sempre que possível, ou por [[mandado]].',
      ['ficta', 'juízo comum', 'edital']],
    ['parágrafo único', '[[Não encontrado]] o acusado para ser citado, o Juiz encaminhará as peças existentes ao [[Juízo comum]] para adoção do procedimento [[previsto em lei]].',
      ['Preso', 'Tribunal de Justiça', 'escolhido pelas partes']],
  ], [
    [[], 'O Juizado não cita por [[edital]]: se o acusado não é encontrado, as peças vão para o juízo [[comum]].',
      ['mandado', 'militar', 'cível']],
    [[], 'No juízo comum, o processo remetido pelo Juizado segue o procedimento [[sumário]], conforme o art. 538 do Código de Processo Penal.',
      ['ordinário', 'sumaríssimo', 'do júri']],
  ]),

  ...artigo(67, [
    ['caput', 'A intimação far-se-á por [[correspondência]], com aviso de recebimento [[pessoal]] ou, tratando-se de pessoa jurídica ou firma individual, mediante entrega ao [[encarregado da recepção]], que será obrigatoriamente identificado',
      ['edital', 'facultativo', 'sócio majoritário']],
    ['caput', 'ou, sendo necessário, por [[oficial de justiça]], independentemente de [[mandado ou carta precatória]], ou ainda por qualquer meio [[idôneo]] de comunicação.',
      ['autoridade policial', 'sentença ou acórdão', 'solene']],
    ['parágrafo único', 'Dos atos praticados em [[audiência]] considerar-se-ão [[desde logo]] cientes as partes, os interessados e [[defensores]].',
      ['cartório', 'após a publicação', 'peritos']],
  ], [
    [[], 'Quando a intimação é feita por oficial de justiça, ela [[independe]] de mandado ou carta precatória.\nQuem participou da audiência não precisa de nova intimação dos atos ali praticados: já é considerado [[ciente]].',
      ['depende', 'revel', 'ausente']],
  ]),

  ...artigo(68, [
    ['', 'Do ato de [[intimação]] do autor do fato e do mandado de [[citação]] do acusado, constará a necessidade de seu comparecimento acompanhado de [[advogado]], com a advertência de que, na sua falta, ser-lhe-á designado [[defensor público]].',
      ['prisão', 'testemunhas', 'conciliador']],
    ['', 'constará a [[necessidade]] de seu comparecimento acompanhado de advogado, com a [[advertência]] de que, na sua falta, ser-lhe-á [[designado]] defensor público.',
      ['faculdade', 'promessa', 'negado']],
  ], [
    [[], 'A presença de advogado não é mera recomendação: a lei fala em [[necessidade]].\nQuem comparece sem advogado recebe um [[defensor público]].',
      ['conveniência', 'juiz leigo', 'promotor de justiça']],
  ]),

  ...artigo(69, [
    ['caput', 'A [[autoridade policial]] que tomar conhecimento da ocorrência lavrará [[termo circunstanciado]] e o encaminhará [[imediatamente]] ao Juizado, com o autor do fato e a vítima, providenciando-se as requisições dos [[exames periciais]] necessários.',
      ['autoridade administrativa', 'auto de prisão em flagrante', 'em até dez dias', 'antecedentes criminais']],
    ['parágrafo único', 'Ao autor do fato que, após a [[lavratura do termo]], for imediatamente encaminhado ao juizado ou assumir o [[compromisso]] de a ele comparecer, não se imporá [[prisão em flagrante]], nem se exigirá [[fiança]].',
      ['sentença condenatória', 'risco', 'pena de multa', 'representação']],
    ['parágrafo único', 'Em caso de [[violência doméstica]], o juiz poderá determinar, como medida de [[cautela]], seu [[afastamento]] do lar, domicílio ou local de convivência com a vítima.',
      ['reincidência', 'execução', 'retorno']],
  ], [
    [[], 'Na infração de menor potencial ofensivo, a polícia registra a ocorrência em [[termo circunstanciado]].\nPara evitar o flagrante, basta que o autor do fato vá ao Juizado de imediato ou assuma o [[compromisso]] de comparecer.',
      ['auto de infração', 'boletim de antecedentes', 'pagamento']],
  ]),

  ...artigo(70, [
    ['', 'Comparecendo o [[autor do fato]] e a [[vítima]], e não sendo possível a realização imediata da [[audiência preliminar]], será designada data próxima, da qual [[ambos sairão cientes]].',
      ['promotor', 'audiência de instrução', 'serão citados por edital']],
    ['', 'não sendo possível a realização [[imediata]] da audiência preliminar, será designada [[data próxima]]',
      ['gravada', 'perícia', 'nova autoridade']],
  ], [
    [[], 'Se a audiência preliminar não puder ocorrer na hora, marca-se [[data próxima]].\nOs presentes já saem [[cientes]] do novo dia, sem precisar de outra intimação.',
      ['audiência de instrução', 'condenados', 'dispensados']],
  ]),

  ...artigo(71, [
    ['', 'Na falta do comparecimento de [[qualquer dos envolvidos]], a [[Secretaria]] providenciará sua intimação e, se for o caso, a do [[responsável civil]], na forma dos arts. [[67 e 68]] desta Lei.',
      ['todos os envolvidos', 'autoridade policial', 'conciliador', '72 e 73']],
    ['', 'Na falta do [[comparecimento]] de qualquer dos envolvidos, a Secretaria providenciará sua [[intimação]] e, se for o caso, a do responsável civil',
      ['pagamento', 'condução coercitiva', 'prisão']],
  ], [
    [[], 'Quem providencia a intimação de quem faltou é a [[Secretaria]] do Juizado.\nTambém pode ser intimado o [[responsável civil]], se for o caso.',
      ['vítima', 'autoridade policial', 'perito']],
  ]),

  ...artigo(72, [
    ['', 'Na audiência preliminar, presente o representante do [[Ministério Público]], o autor do fato e a vítima e, [[se possível]], o [[responsável civil]], acompanhados por seus [[advogados]]',
      ['Conselho Tutelar', 'obrigatoriamente', 'perito', 'familiares']],
    ['', 'o Juiz esclarecerá sobre a possibilidade da [[composição dos danos]] e da aceitação da proposta de aplicação [[imediata]] de pena [[não privativa]] de liberdade.',
      ['prisão cautelar', 'futura', 'privativa']],
  ], [
    [[], 'O Ministério Público, o autor do fato, a vítima e os advogados devem estar presentes; o [[responsável civil]] participa se possível.\nNa audiência, o juiz esclarece sobre a composição dos danos e sobre a proposta de [[transação penal]].',
      ['perito', 'delegado', 'colaboração premiada']],
  ]),

  ...artigo(73, [
    ['caput', 'A conciliação será conduzida pelo [[Juiz]] ou por [[conciliador]] sob sua [[orientação]].',
      ['delegado', 'escrivão', 'fiança']],
    ['parágrafo único', 'Os conciliadores são [[auxiliares da Justiça]], recrutados, na forma da [[lei local]], [[preferentemente]] entre bacharéis em Direito, excluídos os que exerçam funções na administração da [[Justiça Criminal]].',
      ['membros do Ministério Público', 'lei federal', 'exclusivamente', 'Fazenda Pública']],
  ], [
    [[], 'Não é preciso ser bacharel em Direito para ser conciliador: a lei estabelece apenas uma [[preferência]].\nQuem exerce função na administração da Justiça Criminal [[não pode]] ser conciliador.',
      ['obrigação', 'proibição', 'deve']],
  ]),

  ...artigo(74, [
    ['caput', 'A composição dos danos civis será reduzida a [[escrito]] e, [[homologada]] pelo Juiz mediante sentença [[irrecorrível]], terá eficácia de [[título]] a ser executado no juízo civil competente.',
      ['depoimento', 'anulada', 'recorrível', 'queixa']],
    ['caput', 'homologada pelo Juiz mediante sentença irrecorrível, terá eficácia de título a ser executado no [[juízo civil]] competente.',
      ['juízo criminal', 'Juizado Criminal', 'tribunal do júri']],
    ['parágrafo único', 'Tratando-se de ação penal de iniciativa [[privada]] ou de ação penal pública [[condicionada à representação]], o acordo homologado acarreta a [[renúncia]] ao direito de queixa ou representação.',
      ['pública', 'incondicionada', 'decadência']],
  ], [
    [[], 'Nos crimes de ação penal pública [[incondicionada]], a lei não atribui ao acordo sobre os danos o efeito de renúncia.\nO acordo descumprido é executado no juízo [[civil]].',
      ['condicionada', 'criminal', 'militar']],
  ]),

  ...artigo(75, [
    ['caput', '[[Não obtida]] a composição dos danos civis, será dada imediatamente ao [[ofendido]] a oportunidade de exercer o direito de representação [[verbal]], que será reduzida a [[termo]].',
      ['Homologada', 'acusado', 'sigilosa', 'sentença']],
    ['parágrafo único', 'O não oferecimento da representação na audiência preliminar [[não implica]] [[decadência]] do direito, que poderá ser exercido no prazo [[previsto em lei]].',
      ['implica', 'perempção', 'fixado pelo conciliador', 'de dez dias']],
  ], [
    [[], 'A vítima que não representa na audiência preliminar ainda pode fazê-lo [[depois]], dentro do prazo legal.\nA representação pode ser feita [[verbalmente]] e será reduzida a termo.',
      ['somente na sentença', 'apenas por escrito', 'pelo conciliador']],
  ]),

  ...artigo(76, [
    ['caput', 'Havendo [[representação]] ou tratando-se de crime de ação penal pública [[incondicionada]], não sendo caso de [[arquivamento]], o [[Ministério Público]] poderá propor a aplicação imediata de pena restritiva de direitos ou multas, a ser especificada na proposta.',
      ['condenação', 'privada', 'recurso', 'Juiz']],
    ['caput e § 1º', 'o Ministério Público poderá propor a aplicação imediata de pena [[restritiva de direitos ou multas]], a ser especificada na proposta.\nNas hipóteses de ser a pena de multa a única aplicável, o Juiz poderá reduzi-la até a [[metade]].',
      ['privativa de liberdade', 'terça parte', 'décima parte']],
    ['§ 2º, I', 'Não se admitirá a proposta se ficar comprovado:\nter sido o autor da infração condenado, pela prática de [[crime]], à pena [[privativa de liberdade]], por sentença [[definitiva]];',
      ['contravenção', 'de multa', 'recorrível']],
    ['§ 2º, II', 'Não se admitirá a proposta se ficar comprovado:\nter sido o agente beneficiado anteriormente, no prazo de [[cinco anos]], pela aplicação de pena [[restritiva ou multa]], nos termos deste artigo;',
      ['dois anos', 'dez anos', 'privativa de liberdade']],
    ['§ 2º, III', 'Não se admitirá a proposta se ficar comprovado:\nnão indicarem os [[antecedentes]], a conduta social e a personalidade do agente, bem como os [[motivos e as circunstâncias]], ser necessária e [[suficiente]] a adoção da medida.',
      ['familiares', 'danos e as despesas', 'obrigatória']],
    ['§ 3º', '[[Aceita]] a proposta pelo autor da infração e seu [[defensor]], será submetida à apreciação do [[Juiz]].',
      ['Recusada', 'responsável civil', 'conciliador']],
    ['§ 4º', 'o Juiz aplicará a pena restritiva de direitos ou multa, que [[não importará]] em [[reincidência]], sendo registrada apenas para impedir novamente o mesmo benefício no prazo de [[cinco anos]].',
      ['importará', 'absolvição', 'dez anos', 'dois anos']],
    ['§§ 5º e 6º', 'Da sentença prevista no parágrafo anterior caberá a [[apelação]] referida no art. 82 desta Lei.\nA imposição da sanção de que trata o § 4º deste artigo não constará de certidão de [[antecedentes criminais]], salvo para os fins previstos no mesmo dispositivo, e não terá efeitos [[civis]]',
      ['reclamação', 'nascimento', 'penais']],
  ], [
    [[], 'A transação penal é proposta pelo [[Ministério Público]] e depende de aceitação do autor da infração e de seu defensor.\nO benefício anterior impede novo benefício pelo prazo de [[cinco anos]].\nCondenação anterior por [[contravenção]] não está entre os impedimentos do § 2º.',
      ['Juiz', 'dois anos', 'crime']],
  ]),
]
