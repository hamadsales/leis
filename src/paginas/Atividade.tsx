import { useEffect, useRef, useState } from 'react'
import { faseVizinha, nomeDaFase, trilhaDe } from '../data/trilhas'
import { CONSOLOS, ELOGIOS } from '../data/mensagens'
import { REGRAS } from '../dominio/config'
import { CONQUISTAS } from '../dominio/conquistas'
import { sequenciaDeDias } from '../dominio/datas'
import type { Sessao } from '../dominio/estado'
import { itemDe } from '../dominio/itens'
import { chaveDaFase, CHAVE_REVISAO, continuar, descartarSessao, iniciarFase, marcar, pular, respostasCertas, usaVidas, verificar } from '../dominio/sessao'
import { agir, perfilAtual, usePerfil, useVidas } from '../estado/loja'
import { mudarTamanhoTexto, TAMANHOS, useTamanhoTexto } from '../estado/texto'
import { abrirTrilha } from '../estado/trilha'
import { irPara, substituirPor } from '../rotas'
import { tocar } from '../sons'
import { Barra } from '../componentes/Barra'
import { Balao, Coruja } from '../componentes/Coruja'
import { ExercicioLacunas } from '../componentes/ExercicioLacunas'
import { ExercicioQuestao } from '../componentes/ExercicioQuestao'
import { Icone } from '../componentes/Icone'
import { abrirRevisao, ContagemVida } from '../componentes/Indicadores'
import { EstadoNuvem } from '../componentes/Sincronizacao'
import { Janela } from '../componentes/Janela'
import { dicaDaFase } from './Trilha'

/** Quem veio da Revisão pode ter aberto uma fase de outra trilha: volta para a trilha certa. */
const mostrarTrilhaDe = (s: Sessao) => { if (s.fase !== null) abrirTrilha(trilhaDe(s.fase)) }
const sair = (s: Sessao) => { mostrarTrilhaDe(s); irPara(s.modo === 'revisao' ? '/revisao' : '/') }

function SemVidas({ s }: { s: Sessao }) {
  return (
    <main className="tela-cheia">
      <Coruja humor="triste" tamanho={130} />
      <h1>Seus corações acabaram</h1>
      <p>Seu progresso nesta fase está guardado. Para continuar, escolha um caminho:</p>
      <ul className="caminhos">
        <li><Icone nome="relogio" /> <span>Espere. <ContagemVida /></span></li>
        <li><Icone nome="haltere" /> <span>Revise. Cada {REGRAS.acertosRevisaoPorVida} acertos na Revisão devolvem um coração, e errar lá não custa nada.</span></li>
        <li><Icone nome="engrenagem" /> <span>Desligue os corações nos ajustes, se preferir estudar sem limite.</span></li>
      </ul>
      <button className="botao" onClick={() => abrirRevisao()}>Revisar agora</button>
      <button className="botao botao-discreto" onClick={() => irPara('/ajustes')}>Abrir ajustes</button>
      <button className="botao botao-discreto" onClick={() => sair(s)}>Voltar à trilha</button>
    </main>
  )
}

function Resumo({ s }: { s: Sessao }) {
  const r = s.resumo!
  const e = usePerfil()
  const fechar = (rota: string) => { mostrarTrilhaDe(s); substituirPor(rota); agir((x) => descartarSessao(x, s.chave)) }
  const proxima = r.primeiraConclusao ? faseVizinha(s.fase!, 1) : undefined
  const abrirFase = (id: number) => {
    agir((x, t) => iniciarFase(descartarSessao(x, s.chave), id, t))
    substituirPor(`/atividade/${chaveDaFase(id)}`)
  }
  const titulo = s.modo === 'revisao' ? 'Revisão concluída!' : s.modo === 'treino' ? 'Treino concluído!' : r.aprovado ? 'Fase concluída!' : 'Quase lá!'
  return (
    <main className="tela-cheia resumo">
      <Coruja humor={r.aprovado ? 'feliz' : 'triste'} tamanho={130} />
      <h1>{titulo}</h1>
      <p>{r.aprovado ? (r.primeiraConclusao ? 'Muito bem! Você concluiu mais uma fase.' : s.titulo) : `Você precisa de ${e.config.percentualMinimo}% na primeira tentativa para liberar a próxima fase. Os erros já estão na sua Revisão.`}</p>
      <dl className="placar">
        <div className="placar-xp"><dt>XP ganho</dt><dd>+{r.xp}</dd></div>
        <div className="placar-pct"><dt>Acertos de 1ª</dt><dd>{r.percentual}%</dd></div>
        <div className="placar-erro"><dt>Itens errados</dt><dd>{r.erros.length}</dd></div>
      </dl>
      {r.vidasGanhas > 0 && <p className="ganho"><Icone nome="coracao" /> Você recuperou {r.vidasGanhas} {r.vidasGanhas === 1 ? 'coração' : 'corações'}.</p>}
      {r.conquistas.map((id) => <p key={id} className="ganho"><Icone nome="coroa" /> Nova conquista: {CONQUISTAS.find((c) => c.id === id)?.titulo}</p>)}
      <EstadoNuvem />
      {proxima && <button className="botao" onClick={() => abrirFase(proxima.id)}>Próxima: {proxima.tipo === 'artigo' ? nomeDaFase(proxima).split(' — ')[0] : 'questões'}</button>}
      {!r.aprovado && <button className="botao" onClick={() => abrirFase(s.fase!)}>Tentar de novo</button>}
      <button className={`botao ${proxima || !r.aprovado ? 'botao-discreto' : ''}`} onClick={() => fechar(s.modo === 'revisao' ? '/revisao' : '/')}>{s.modo === 'revisao' ? 'Voltar à Revisão' : 'Voltar à trilha'}</button>
    </main>
  )
}

export function Atividade({ chave }: { chave: string }) {
  const e = usePerfil()
  const vidas = useVidas()
  const texto = useTamanhoTexto()
  const s = e.sessoes[chave]
  const [dialogo, abrir] = useState<'sair' | 'pular' | null>(null)
  const corpo = useRef<HTMLElement>(null)
  const id = s?.fila[0]
  const numero = s ? s.resolvidos.length + s.fila.length * 1000 : 0

  useEffect(() => { if (!s) substituirPor(chave === CHAVE_REVISAO ? '/revisao' : '/') }, [s, chave])
  useEffect(() => { corpo.current?.scrollTo(0, 0) }, [id, numero])
  useEffect(() => { if (s?.resumo && perfilAtual().config.sons) tocar('fim') }, [Boolean(s?.resumo)])

  if (!s) return null
  if (s.resumo) return <Resumo s={s} />

  const comVidas = usaVidas(e, s)
  const c = s.correcao
  if (comVidas && vidas.quantidade === 0 && !c) return <SemVidas s={s} />

  const item = itemDe(id)
  const lacuna = item.tipo === 'lacuna'
  const pronto = !s.marcacao.includes(null)
  const repetindo = id in s.primeira && !c
  const indice = s.resolvidos.length
  const fala = c ? (c.certo ? ELOGIOS : CONSOLOS)[indice % (c.certo ? ELOGIOS : CONSOLOS).length] : repetindo ? 'De novo este! Agora vai.' : dicaDaFase(item.fase, indice)
  const etapa = s.modo !== 'fase' ? null : repetindo ? 'Revisão dos erros' : lacuna ? (item.exercicio.tipo === 'literal' ? 'Memorização' : 'Fixação') : null

  const conferir = () => {
    agir((x, t) => verificar(x, chave, t))
    const nova = perfilAtual().sessoes[chave]?.correcao
    if (nova && perfilAtual().config.sons) tocar(nova.certo ? 'certo' : 'errado')
  }
  const seguir = () => agir((x, t) => continuar(x, chave, t))

  return (
    <div className="atividade">
      <header className="atividade-topo">
        <button className="botao-icone" onClick={() => abrir('sair')} aria-label="Sair da atividade"><Icone nome="fechar" tamanho={26} /></button>
        <Barra valor={(100 * (s.resolvidos.length + (c?.certo ? 1 : 0))) / s.total} rotulo="Progresso da atividade" marcador />
        <button className="botao-icone botao-texto-tamanho" onClick={() => mudarTamanhoTexto(texto + 1)} aria-label={`Tamanho do texto: ${TAMANHOS[texto].nome}. Toque para mudar`}><small>A</small>A</button>
        <span className="contador ind-vida" aria-label={comVidas ? `${vidas.quantidade} corações` : 'Sem custo de corações'}><Icone nome="coracao" tamanho={24} /> {comVidas ? vidas.quantidade : '∞'}</span>
        <span className="contador ind-chama" aria-label="Dias seguidos"><Icone nome="chama" tamanho={24} /> {sequenciaDeDias(e.diasDeEstudo, Date.now())}</span>
      </header>
      <main className="atividade-corpo" ref={corpo}>
        <div className="atividade-titulo">
          <h1>{lacuna ? 'COMPLETE AS LACUNAS' : 'RESOLVA A QUESTÃO'}</h1>
          <p className="apagado">{etapa && <span className="etapa">{etapa}</span>}<span className="instrucao">{lacuna ? 'Arraste ou toque nas palavras corretas para completar o texto:' : 'Marque uma alternativa e confirme.'}</span></p>
        </div>
        <div className="fala"><Balao lado="direita">{fala}</Balao><Coruja humor={c ? (c.certo ? 'feliz' : 'triste') : 'normal'} tamanho={80} /></div>
        {lacuna
          ? <ExercicioLacunas key={`${id}-${numero}`} lei={item.trilha.lei} exercicio={item.exercicio} semente={`${s.semente}-${id in s.primeira && !c ? 'r' : ''}`} marcacao={s.marcacao} correcao={c} aoMarcar={(m) => agir((x) => marcar(x, chave, m))} />
          : <ExercicioQuestao key={id} trilha={item.trilha} questao={item.questao} marcacao={s.marcacao} correcao={c} aoMarcar={(m) => agir((x) => marcar(x, chave, m))} />}
      </main>
      <footer className={`atividade-rodape ${c ? (c.certo ? 'certo' : 'errado') : ''}`}>
        <div className="rodape-conteudo">
          <div role="status" className="retorno">
            {c && (
              <>
                <strong>{c.certo ? 'Correto!' : 'Incorreto'}{c.xp > 0 && <em>+{c.xp} XP{c.bonus > 0 ? ` (bônus por ${s.combo} seguidos)` : ''}</em>}{c.perdeuVida && <em>−1 coração</em>}</strong>
                {!c.certo && (lacuna
                  ? <ul>{respostasCertas(id).map((r, i) => !c.detalhes[i] && <li key={i}>Lacuna {i + 1}: <b>{r}</b></li>)}</ul>
                  : <p>Alternativa correta: <b>{respostasCertas(id)[0]}</b></p>)}
                {!lacuna && <button className="ver-explicacao" onClick={() => corpo.current?.querySelector('.explicacao')?.scrollIntoView({ block: 'start', behavior: e.config.animacoes ? 'smooth' : 'instant' })}>Ver explicação</button>}
              </>
            )}
          </div>
          {c ? <button className={`botao ${c.certo ? '' : 'botao-erro'}`} onClick={seguir}>CONTINUAR</button> : (
            <div className="rodape-botoes">
              <button className="botao" disabled={!pronto} onClick={conferir}><Icone nome="check" /> {lacuna ? 'VERIFICAR' : 'CONFIRMAR'}</button>
              <button className="botao-texto" disabled={s.fila.length < 2} onClick={() => abrir('pular')}>Pular</button>
            </div>
          )}
        </div>
      </footer>
      {dialogo === 'sair' && (
        <Janela titulo="Sair da atividade?" aoFechar={() => abrir(null)}>
          <p>{s.modo === 'revisao' ? 'O que você já respondeu fica registrado. A próxima revisão monta uma lista nova.' : 'Seu progresso fica guardado e você retoma deste ponto.'}</p>
          <button className="botao" onClick={() => abrir(null)}>Continuar estudando</button>
          <button className="botao botao-discreto" onClick={() => sair(s)}>Sair</button>
        </Janela>
      )}
      {dialogo === 'pular' && (
        <Janela titulo="Pular este item?" aoFechar={() => abrir(null)}>
          <p>Ele vai para o fim da fila e volta ainda nesta atividade. {comVidas ? `Pular custa ${REGRAS.custoPular} coração, mas não conta como erro.` : 'Pular aqui não custa nada.'}</p>
          <button className="botao" onClick={() => { abrir(null); agir((x, t) => pular(x, chave, t)) }}>{comVidas ? 'Pular e gastar 1 coração' : 'Pular'}</button>
          <button className="botao botao-discreto" onClick={() => abrir(null)}>Ficar nesta</button>
        </Janela>
      )}
    </div>
  )
}
