import { exerciciosDoArtigo, type Linha, type LinhaFixacao } from '../lacunas/construtor'

const artigo = (n: number, literais: Linha[], fixacao: LinhaFixacao[]) => exerciciosDoArtigo(n, literais, fixacao, '9099-')

export const ARTIGOS_3_A_19 = [
  ...artigo(3, [
    ['caput', 'O Juizado Especial Cível tem competência para [[conciliação]], processo e julgamento das causas cíveis de [[menor complexidade]]',
      ['arbitragem', 'maior valor', 'investigação']],
    ['I, III e IV', 'as causas cujo valor não exceda a [[quarenta]] vezes o salário mínimo;\na ação de despejo para [[uso próprio]];\nas ações [[possessórias]] sobre bens imóveis de valor não excedente ao fixado no inciso I deste artigo.',
      ['sessenta', 'vinte', 'falta de pagamento', 'alimentares']],
    ['§ 1º', 'Compete ao Juizado Especial promover a [[execução]]:\ndos seus [[julgados]];\ndos títulos executivos [[extrajudiciais]], no valor de até quarenta vezes o salário mínimo',
      ['anulação', 'judiciais', 'conciliadores']],
    ['§ 2º', 'Ficam excluídas da competência do Juizado Especial as causas de natureza [[alimentar]], falimentar, fiscal e de interesse da [[Fazenda Pública]]',
      ['contratual', 'possessória', 'vizinhança']],
    ['§ 2º', 'e também as relativas a [[acidentes de trabalho]], a resíduos e ao [[estado e capacidade das pessoas]], ainda que de cunho [[patrimonial]].',
      ['acidentes de trânsito', 'contratos de locação', 'moral']],
    ['§ 3º', 'A opção pelo procedimento previsto nesta Lei importará em [[renúncia]] ao crédito [[excedente]] ao limite estabelecido neste artigo, excetuada a hipótese de [[conciliação]].',
      ['preferência', 'vencido', 'revelia']],
  ], [
    [[], 'Quem escolhe o Juizado abre mão do valor que passa de [[40 salários mínimos]], a não ser que haja [[acordo]].\nPensão alimentícia [[não pode]] ser cobrada no Juizado Cível.',
      ['20 salários mínimos', '60 salários mínimos', 'recurso', 'deve']],
  ]),

  ...artigo(4, [
    ['I', 'do domicílio do [[réu]] ou, a critério do [[autor]], do local onde aquele exerça atividades [[profissionais ou econômicas]] ou mantenha estabelecimento, filial, agência, sucursal ou escritório;',
      ['juiz', 'políticas ou religiosas', 'conciliador']],
    ['II e III', 'do lugar onde a [[obrigação]] deva ser satisfeita;\ndo domicílio do autor ou do local do ato ou fato, nas ações para [[reparação de dano]] de qualquer natureza.',
      ['sentença', 'despejo para uso próprio', 'cobrança de tributo']],
    ['parágrafo único', '[[Em qualquer hipótese]], poderá a ação ser proposta no foro previsto no inciso [[I]] deste artigo.',
      ['Só em último caso', 'II', 'III']],
  ], [
    [[], 'Na ação de indenização, o autor pode escolher o foro do [[próprio domicílio]].\nO foro do domicílio do réu serve para [[qualquer]] causa do Juizado Cível.',
      ['juiz mais antigo', 'nenhuma', 'tribunal do júri']],
  ]),

  ...artigo(5, [
    ['', 'O Juiz dirigirá o processo com [[liberdade]] para determinar as [[provas]] a serem produzidas, para apreciá-las e para dar especial valor às regras de [[experiência comum ou técnica]].',
      ['sigilo', 'penas', 'hierarquia judiciária']],
    ['', 'O [[Juiz]] dirigirá o processo com liberdade para [[determinar]] as provas a serem produzidas, para [[apreciá-las]]',
      ['conciliador', 'vender', 'arquivá-las']],
  ], [
    [[], 'O juiz do Juizado Cível [[pode]] determinar provas por iniciativa própria.\nAs regras de experiência ajudam o juiz a [[avaliar]] as provas.',
      ['não pode', 'destruir', 'adiar']],
  ]),

  ...artigo(6, [
    ['', 'O Juiz adotará em cada caso a decisão que reputar mais [[justa e equânime]], atendendo aos [[fins sociais]] da lei e às exigências do [[bem comum]].',
      ['rápida e econômica', 'prazos finais', 'interesse do autor']],
  ], [
    [[], 'A solução justa é buscada caso a caso, com atenção aos fins sociais da lei e ao [[bem comum]].',
      ['interesse do autor', 'valor da causa', 'costume local']],
  ]),

  ...artigo(7, [
    ['caput', 'Os conciliadores e Juízes leigos são [[auxiliares da Justiça]], recrutados, os primeiros, [[preferentemente]], entre os [[bacharéis em Direito]], e os segundos, entre [[advogados]] com mais de cinco anos de experiência.',
      ['membros do Ministério Público', 'obrigatoriamente', 'servidores aposentados', 'delegados']],
    ['caput', 'e os segundos, entre advogados com mais de [[cinco anos]] de experiência.',
      ['dois anos', 'três anos', 'dez anos']],
    ['parágrafo único', 'Os Juízes leigos ficarão [[impedidos]] de exercer a [[advocacia]] perante os [[Juizados Especiais]], enquanto no desempenho de suas funções.',
      ['autorizados', 'docência', 'tribunais superiores']],
  ], [
    [[], 'Ser bacharel em Direito é uma preferência para o [[conciliador]].\nSer advogado com mais de cinco anos de experiência é uma exigência para o [[juiz leigo]].',
      ['juiz togado', 'escrivão', 'preposto']],
  ]),

  ...artigo(8, [
    ['caput', 'Não poderão ser partes, no processo instituído por esta Lei, o [[incapaz]], o preso, as pessoas jurídicas de [[direito público]], as empresas públicas da União, a massa falida e o insolvente civil.',
      ['idoso', 'condomínio', 'direito privado']],
    ['caput', 'o incapaz, o [[preso]], as pessoas jurídicas de direito público, as empresas públicas da [[União]], a [[massa falida]] e o insolvente civil.',
      ['iniciativa privada', 'microempresa', 'aposentado']],
    ['§ 1º, I e II', 'as pessoas físicas [[capazes]], excluídos os [[cessionários]] de direito de pessoas jurídicas;\nas pessoas enquadradas como microempreendedores individuais, [[microempresas]] e empresas de pequeno porte',
      ['insolventes', 'herdeiros', 'sociedades anônimas']],
    ['§ 1º, III e IV', 'as pessoas jurídicas qualificadas como Organização da Sociedade Civil de [[Interesse Público]], nos termos da Lei nº 9.790, de 23 de março de 1999;\nas sociedades de [[crédito ao microempreendedor]]',
      ['Interesse Privado', 'capital aberto', 'economia mista']],
    ['§ 2º', 'O maior de [[dezoito]] anos poderá ser [[autor]], [[independentemente]] de assistência, inclusive para fins de conciliação.',
      ['dezesseis', 'réu', 'na dependência']],
  ], [
    [[], 'Uma grande empresa não pode mover ação no Juizado Cível, mas pode ser [[ré]].\nJá a microempresa é admitida também como [[autora]].',
      ['conciliadora', 'testemunha', 'juíza leiga']],
  ]),

  ...artigo(9, [
    ['caput', 'Nas causas de valor até [[vinte salários mínimos]], as partes comparecerão [[pessoalmente]], podendo ser assistidas por advogado; nas de valor superior, a assistência é [[obrigatória]].',
      ['quarenta salários mínimos', 'por procurador', 'facultativa']],
    ['§ 1º', 'Sendo [[facultativa]] a assistência, se uma das partes comparecer assistida por [[advogado]], ou se o réu for pessoa jurídica ou firma individual, terá a outra parte, [[se quiser]], assistência judiciária prestada por órgão instituído junto ao Juizado Especial',
      ['obrigatória', 'testemunha', 'se for idosa']],
    ['§§ 2º e 3º', 'O Juiz [[alertará]] as partes da conveniência do patrocínio por advogado, quando a causa o recomendar.\nO mandato ao advogado poderá ser [[verbal]], salvo quanto aos [[poderes especiais]].',
      ['multará', 'secreto', 'honorários']],
    ['§ 4º', 'O réu, sendo pessoa jurídica ou titular de firma individual, poderá ser representado por [[preposto credenciado]], munido de carta de preposição com poderes para [[transigir]], sem haver necessidade de [[vínculo empregatício]].',
      ['sócio majoritário', 'julgar', 'autorização judicial']],
  ], [
    [[], 'Até 20 salários mínimos, a presença do advogado é [[opcional]].\nAcima de 20 e até 40 salários mínimos, é [[obrigatória]].\nO preposto [[não precisa]] ser empregado da empresa.',
      ['proibida', 'precisa', 'suspeita']],
  ]),

  ...artigo(10, [
    ['', '[[Não se admitirá]], no processo, qualquer forma de [[intervenção de terceiro]] nem de assistência. Admitir-se-á o [[litisconsórcio]].',
      ['Será obrigatória', 'conciliação', 'recurso adesivo', 'pedido contraposto']],
  ], [
    [[], 'Duas pessoas [[podem]] propor juntas a mesma ação no Juizado Cível: isso é [[litisconsórcio]].\nO Código de Processo Civil (art. 1.062) admite nos Juizados o incidente de [[desconsideração da personalidade jurídica]].',
      ['não podem', 'assistência', 'denunciação da lide']],
  ]),

  ...artigo(11, [
    ['', 'O [[Ministério Público]] [[intervirá]] nos casos [[previstos em lei]].',
      ['Juiz leigo', 'julgará', 'escolhidos pelas partes']],
  ], [
    [[], 'No Juizado Cível, a intervenção do Ministério Público [[não ocorre]] em todas as causas: ela depende de [[previsão legal]].',
      ['é automática', 'pedido do réu', 'sorteio']],
  ]),

  ...artigo(12, [
    ['', 'Os atos processuais serão [[públicos]] e poderão realizar-se em horário [[noturno]], conforme dispuserem as normas de [[organização judiciária]].',
      ['sigilosos', 'de almoço', 'execução fiscal']],
  ], [
    [[], 'Uma audiência às 20 horas é [[permitida]], se as normas de organização judiciária previrem.\nA regra é a [[publicidade]] dos atos.',
      ['nula', 'anulação', 'dispensa']],
  ]),

  ...artigo(12.1, [
    ['', 'Na contagem de prazo em dias, estabelecido por [[lei ou pelo juiz]], para a prática de qualquer ato processual, [[inclusive]] para a interposição de recursos, computar-se-ão somente os dias [[úteis]].',
      ['contrato entre as partes', 'exceto', 'corridos']],
  ], [
    [[], 'No Juizado Cível, domingos e feriados [[não contam]] no prazo em dias.\nO artigo foi incluído pela Lei nº [[13.728/2018]].',
      ['contam em dobro', '9.839/1999', '11.313/2006']],
  ]),

  ...artigo(13, [
    ['caput', 'Os atos processuais serão [[válidos]] sempre que preencherem as [[finalidades]] para as quais forem realizados, atendidos os critérios indicados no art. [[2º]] desta Lei.',
      ['nulos', 'solenidades', '3º', '9º']],
    ['§§ 1º e 2º', 'Não se pronunciará qualquer [[nulidade]] sem que tenha havido [[prejuízo]].\nA prática de atos processuais em outras comarcas poderá ser solicitada por qualquer [[meio idôneo]] de comunicação.',
      ['sentença', 'recurso', 'meio oficial']],
    ['§ 3º', 'Apenas os atos considerados [[essenciais]] serão registrados [[resumidamente]], em notas manuscritas, datilografadas, taquigrafadas ou estenotipadas. Os demais atos poderão ser [[gravados]] em fita magnética ou equivalente',
      ['sigilosos', 'por inteiro', 'anulados']],
    ['§§ 3º e 4º', 'que será [[inutilizada]] após o trânsito em julgado da decisão.\nAs normas [[locais]] disporão sobre a conservação das peças do processo',
      ['publicada', 'federais', 'internacionais']],
  ], [
    [[], 'Os critérios do art. 2º são oralidade, [[simplicidade]], informalidade, economia processual e celeridade.\nUm erro de forma que não prejudicou ninguém [[não gera]] nulidade.',
      ['formalidade', 'gera', 'solenidade']],
  ]),

  ...artigo(14, [
    ['caput', 'O processo instaurar-se-á com a apresentação do [[pedido]], [[escrito ou oral]], à [[Secretaria do Juizado]].',
      ['recurso', 'sempre por advogado', 'Defensoria Pública']],
    ['§ 1º', 'Do pedido constarão, de forma [[simples]] e em linguagem [[acessível]]:\no nome, a qualificação e o [[endereço]] das partes;',
      ['solene', 'técnica', 'patrimônio']],
    ['§ 1º, II e III', 'os fatos e os [[fundamentos]], de forma [[sucinta]];\no objeto e seu [[valor]].',
      ['antecedentes', 'detalhada', 'dono']],
    ['§§ 2º e 3º', 'É lícito formular pedido [[genérico]] quando não for possível determinar, desde logo, a [[extensão]] da obrigação.\nO pedido oral será reduzido a [[escrito]] pela Secretaria do Juizado',
      ['sigiloso', 'origem', 'áudio']],
  ], [
    [[], 'O pedido pode ser feito [[oralmente]] na Secretaria, que o passa para o papel.\nO pedido não precisa de linguagem [[técnica]].',
      ['só por advogado', 'simples', 'clara']],
  ]),

  ...artigo(15, [
    ['', 'Os pedidos mencionados no art. 3º desta Lei poderão ser [[alternativos]] ou [[cumulados]]; nesta última hipótese, desde que [[conexos]] e a soma não ultrapasse o [[limite]] fixado naquele dispositivo.',
      ['genéricos', 'sigilosos', 'idênticos', 'prazo']],
  ], [
    [[], 'Dois pedidos ligados entre si, de 15 salários mínimos cada, [[podem]] ser feitos no mesmo processo, porque somam 30.\nA soma não pode passar de [[40 salários mínimos]].',
      ['não podem', '20 salários mínimos', '60 salários mínimos']],
  ]),

  ...artigo(16, [
    ['', 'Registrado o pedido, [[independentemente]] de distribuição e autuação, a [[Secretaria do Juizado]] designará a [[sessão de conciliação]], a realizar-se no prazo de [[quinze dias]].',
      ['depois', 'autoridade policial', 'audiência de instrução', 'trinta dias']],
  ], [
    [[], 'Registrado o pedido, o primeiro passo é tentar a [[conciliação]].\nQuem marca a sessão é a [[Secretaria]] do Juizado, para acontecer em até [[15 dias]].',
      ['penhora', 'vítima', '30 dias', '5 dias']],
  ]),

  ...artigo(17, [
    ['caput', 'Comparecendo inicialmente [[ambas as partes]], instaurar-se-á, [[desde logo]], a sessão de conciliação, [[dispensados]] o registro prévio de pedido e a citação.',
      ['só o autor', 'após quinze dias', 'exigidos']],
    ['parágrafo único', 'Havendo pedidos [[contrapostos]], poderá ser dispensada a [[contestação formal]] e ambos serão apreciados na [[mesma sentença]].',
      ['genéricos', 'sessão de conciliação', 'segunda instância']],
  ], [
    [[], 'Se autor e réu vão juntos ao Juizado, a conciliação pode começar [[na hora]], sem necessidade de [[citação]].',
      ['em quinze dias', 'acordo', 'sentença']],
  ]),

  ...artigo(18, [
    ['I e II', 'por correspondência, com aviso de recebimento em [[mão própria]];\ntratando-se de pessoa jurídica ou firma individual, mediante entrega ao [[encarregado da recepção]], que será [[obrigatoriamente]] identificado;',
      ['caixa postal', 'sócio majoritário', 'facultativamente']],
    ['III', 'sendo [[necessário]], por [[oficial de justiça]], [[independentemente]] de mandado ou carta precatória.',
      ['proibido', 'autoridade policial', 'mediante expedição']],
    ['§ 1º', 'A citação conterá cópia do [[pedido inicial]], dia e hora para comparecimento do citando e advertência de que, [[não comparecendo]] este, considerar-se-ão [[verdadeiras]] as alegações iniciais, e será proferido julgamento, [[de plano]].',
      ['contrato social', 'pagando', 'falsas', 'em segredo']],
    ['§§ 2º e 3º', 'Não se fará citação por [[edital]].\nO comparecimento [[espontâneo]] suprirá a [[falta ou nulidade]] da citação.',
      ['correspondência', 'tardio', 'cópia ou tradução']],
  ], [
    [[], 'O réu citado que não comparece corre o risco de ver aceitos como verdadeiros os fatos ditos pelo [[autor]].\nSe ninguém sabe onde o réu está, o Juizado Cível [[não pode]] citá-lo por edital.',
      ['conciliador', 'deve', 'escrivão']],
  ]),

  ...artigo(19, [
    ['caput', 'As intimações serão feitas na forma prevista para [[citação]], ou por qualquer outro meio [[idôneo]] de comunicação.',
      ['sentença', 'solene', 'sigiloso']],
    ['§ 1º', 'Dos atos praticados na [[audiência]], considerar-se-ão [[desde logo]] cientes as [[partes]].',
      ['secretaria', 'após dez dias', 'testemunhas']],
    ['§ 2º', 'As partes [[comunicarão]] ao juízo as mudanças de [[endereço]] ocorridas no curso do processo, reputando-se [[eficazes]] as intimações enviadas ao local anteriormente indicado, na ausência da comunicação.',
      ['esconderão', 'advogado', 'nulas']],
  ], [
    [[], 'Quem muda de casa e não avisa o Juizado [[é considerado]] intimado no endereço antigo.\nA intimação aceita mais meios que a citação: vale qualquer meio [[idôneo]].',
      ['não é considerado', 'secreto', 'solene']],
  ]),
]
