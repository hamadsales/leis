/** Dicas da coruja por fase. Orientam a atenção sem revelar a resposta das lacunas. */
export const DICAS: Record<number, string[]> = {
  1: ['Repare em quem cria os Juizados em cada lugar!', 'Quantos ramos formam o Sistema? Leia com calma.'],
  2: ['Cuidado com o valor limite dos Juizados da Fazenda Pública!', 'A lista de exclusões é a queridinha da VUNESP.', 'Parcelas futuras também entram na conta!'],
  3: ['Questões de prova! Elimine o que contraria a letra da lei.', 'Desconfie de números trocados.'],
  4: ['O juiz precisa esperar o pedido das partes?', 'Qual dano a lei quer evitar?'],
  5: ['Regra curta, exceção importante!'],
  6: ['Autor é uma coisa, réu é outra. Não troque os polos!', 'Falta alguém na lista de réus…'],
  7: ['Aqui a lei manda buscar as regras em outro código.'],
  8: ['Cuidado com os prazos processuais!', 'A Fazenda tem algum privilégio aqui?'],
  9: ['O que o procurador pode fazer na audiência?'],
  10: ['Quem entrega os documentos? E até quando?'],
  11: ['Atenção ao prazo do laudo!'],
  12: ['Prazos e provas: leia cada alternativa até o fim.', '“Inclusive” e “exceto” mudam tudo!'],
  13: ['Artigo pequeno, presença grande nas provas.'],
  14: ['Como a ordem do juiz chega à Administração?'],
  15: ['Respire fundo: é o artigo com mais números da lei!', 'Estados e Municípios têm limites diferentes.', 'Quem pode sacar, onde e com quê?'],
  16: ['Hora de aplicar os valores e prazos do art. 13!'],
  17: ['Quem instala os Juizados?'],
  18: ['Conciliador e juiz leigo têm requisitos diferentes!', 'Até quando vale o impedimento?'],
  19: ['Quem supervisiona o conciliador?', 'E se não houver acordo?'],
  20: ['Atenção ao mandato e à recondução!'],
  21: ['Mesmo Estado ou Estados diferentes? O julgador muda!', 'Que tipo de questão admite o pedido?'],
  22: ['Artigo longo: siga o caminho do pedido passo a passo.', 'O que acontece com os pedidos repetidos?'],
  23: ['STJ, STF ou Turmas reunidas? Pense antes de marcar.'],
  24: ['Quais tribunais expedem as normas?'],
  25: ['Este artigo remete a outro. Qual?'],
  26: ['Quanto tempo a lei deu para instalar os Juizados?'],
  27: ['Uma limitação com prazo certo!'],
  28: ['Processos antigos mudam de lugar?'],
  29: ['Quem dá suporte ao funcionamento?'],
  30: ['A lei também conversa com os Juizados Federais.'],
  31: ['Que leis completam as lacunas desta?'],
  32: ['Última fase de artigo! Quando a lei passou a valer?'],
  33: ['Revisão final! Mostre o que você memorizou.', 'Algumas questões exigem outras leis. Fique de olho nas observações.'],
}

export const ELOGIOS = ['Muito bem!', 'Na mosca!', 'Perfeito!', 'É isso aí!', 'Lei seca na ponta da asa!']
export const CONSOLOS = ['Quase! Compare com o texto da lei.', 'Errar aqui é melhor do que na prova.', 'Vamos rever este ponto mais tarde.']

/** Avisos de contexto legislativo, exibidos depois da correção ou na tela da lei. */
export const NOTAS_ARTIGO: Record<number, string> = {
  2: 'O § 3º foi vetado na sanção da lei (Mensagem nº 1.079/2009).',
  6: 'O texto ainda cita a Lei nº 5.869/1973, o CPC antigo. Hoje vale o CPC da Lei nº 13.105/2015, cujo art. 1.046, § 4º, transfere para ele as remissões ao código revogado.',
  7: 'Os prazos em dias são contados em dias úteis nos Juizados, conforme o art. 12-A da Lei nº 9.099/1995, incluído pela Lei nº 13.728/2018. A Lei nº 12.153/2009 não traz essa regra.',
  19: 'O § 4º foi vetado (Mensagem nº 1.079/2009), mas o § 5º continua citando esse parágrafo na redação oficial.',
  27: 'O texto ainda cita a Lei nº 5.869/1973, o CPC antigo. Hoje vale o CPC da Lei nº 13.105/2015, cujo art. 1.046, § 4º, transfere para ele as remissões ao código revogado.',
}
