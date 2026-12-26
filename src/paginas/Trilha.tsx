import { useEffect, useRef, useState } from 'react'
import { codigoDoArtigo, ordinal } from '../data/artigos'
import { intervaloDeArtigos, moduloDe, numeroDaFase, numeroDoModulo, trilhaDe, type Trilha as DadosDaTrilha } from '../data/trilhas'
import type { Fase } from '../data/tipos'
import { REGRAS } from '../dominio/config'
import type { EstadoPerfil } from '../dominio/estado'
import { itensDaFase } from '../dominio/itens'
import { faseAtual, moduloConcluido, percentualDoModulo, situacaoDaFase } from '../dominio/progresso'
import { abrirBau, chaveDaFase, CHAVE_REVISAO, iniciarFase, semVidas } from '../dominio/sessao'
import { agir, usePerfil } from '../estado/loja'
import { abrirTrilha } from '../estado/trilha'
import { irPara } from '../rotas'
import { Barra } from '../componentes/Barra'
import { Balao, Coruja } from '../componentes/Coruja'
import { Icone } from '../componentes/Icone'
import { ContagemVida, abrirRevisao } from '../componentes/Indicadores'
import { Janela } from '../componentes/Janela'
import { SeletorTrilhas } from '../componentes/SeletorTrilhas'

const ALTURA = 138
const POSICOES = [43, 57, 42, 58]
const xDe = (i: number) => POSICOES[i % POSICOES.length]

function Caminho({ total, feitos }: { total: number; feitos: number }) {
  return (
    <svg className="caminho" viewBox={`0 0 100 ${total * ALTURA}`} preserveAspectRatio="none" aria-hidden="true">
      {Array.from({ length: total - 1 }, (_, i) => {
        const [x1, x2, y1, y2] = [xDe(i), xDe(i + 1), (i + 0.5) * ALTURA, (i + 1.5) * ALTURA]
        const m = (y1 + y2) / 2
        return <path key={i} className={i < feitos ? 'feito' : ''} vectorEffect="non-scaling-stroke" d={`M${x1} ${y1} C${x1} ${m} ${x2} ${m} ${x2} ${y2}`} />
      })}
    </svg>
  )
}

const Louros = () => (
  <svg className="louros" viewBox="0 0 124 84" aria-hidden="true">
    {[false, true].map((d) => (
      <g key={String(d)} transform={d ? 'translate(124 0) scale(-1 1)' : undefined} fill="#e9b93f">
        <path d="M20 78C6 62 4 34 15 12" fill="none" stroke="#e9b93f" strokeWidth="2.500" />
        {[[13, 14, 20], [8, 28, -8], [17, 32, 40], [6, 44, -20], [15, 48, 25], [9, 60, -35], [19, 63, 10]].map(([x, y, r]) => <ellipse key={y} cx={x} cy={y} rx="4" ry="8" transform={`rotate(${r} ${x} ${y})`} />)}
      </g>
    ))}
  </svg>
)

const prefixo = (f: Fase) => (f.tipo === 'artigo' ? `Art. ${ordinal(f.artigo)}` : 'Questões')
const nivel = (f: Fase) => (f.tipo === 'questoes' && f.nivel ? ` · ${f.nivel}` : '')

function No({ fase, indice, e, aoAbrir }: { fase: Fase; indice: number; e: EstadoPerfil; aoAbrir: (f: Fase) => void }) {
  const s = situacaoDaFase(e, fase.id)
  const pct = e.fases[fase.id]?.melhorPercentual ?? 0
  const x = xDe(indice)
  const lado = x < 50 ? 'esquerda' : 'direita'
  const andamento = e.sessoes[chaveDaFase(fase.id)]
  const emAndamento = s === 'atual' && andamento && !andamento.resumo
  const estados = { concluida: `concluída com ${pct}%`, atual: 'disponível', bloqueada: 'bloqueada' }
  return (
    <li className={`parada parada-${s} parada-${fase.tipo} rotulo-${lado}`} style={{ top: indice * ALTURA, '--x': `${x}%` } as React.CSSProperties} id={`fase-${fase.id}`}>
      <div className="rotulo" lang="pt-BR"><small>Fase {numeroDaFase(fase.id)}{nivel(fase)}</small><strong>{prefixo(fase)}</strong><span>{fase.rotulo}</span></div>
      <div className="no-area">
        {s === 'concluida' && pct === 100 && <Louros />}
        {s === 'atual' && <span className="comecar">{emAndamento ? 'CONTINUAR' : 'COMEÇAR'}</span>}
        <button className="no" onClick={() => aoAbrir(fase)} aria-label={`Fase ${numeroDaFase(fase.id)}, ${prefixo(fase)}${nivel(fase)}, ${fase.titulo}, ${estados[s]}`}>
          {s === 'bloqueada' ? <Icone nome="cadeado" tamanho={30} /> : s === 'concluida' ? <Icone nome={fase.tipo === 'questoes' ? 'trofeu' : 'check'} tamanho={38} />
            : fase.tipo === 'questoes' ? <Icone nome="estrela" tamanho={36} /> : <span className="miolo" />}
        </button>
        {s === 'bloqueada' && fase.tipo === 'questoes' && <span className="selo selo-questoes"><Icone nome="estrela" tamanho={14} /></span>}
        {s === 'concluida' && <span className="selo">{pct}%</span>}
      </div>
      {s === 'atual' && (
        <div className="companhia">
          <Coruja tamanho={74} />
          <Balao>{fase.tipo === 'artigo' ? `Pronto para o Artigo\u00a0${ordinal(fase.artigo)}?` : 'Hora das questões!'}</Balao>
        </div>
      )}
    </li>
  )
}

function DetalheFase({ fase, aoFechar }: { fase: Fase; aoFechar: () => void }) {
  const e = usePerfil()
  const s = situacaoDaFase(e, fase.id)
  const p = e.fases[fase.id]
  const n = itensDaFase(fase.id).length
  const sessao = e.sessoes[chaveDaFase(fase.id)]
  const aberta = sessao && !sessao.resumo ? sessao : null
  const travada = s === 'atual' && semVidas(e, Date.now())
  const abrir = (recomecar: boolean) => {
    agir((x, t) => iniciarFase(x, fase.id, t, recomecar))
    irPara(`/atividade/${chaveDaFase(fase.id)}`)
  }
  return (
    <Janela titulo={`${prefixo(fase)}: ${fase.titulo}`} aoFechar={aoFechar}>
      <p className="apagado">Fase {numeroDaFase(fase.id)} · {n} {fase.tipo === 'artigo' ? 'exercícios de lacunas' : `questões do caderno ${trilhaDe(fase.id).caderno}`}{nivel(fase)}</p>
      {s === 'bloqueada' ? <p>Conclua a fase {numeroDaFase(fase.id) - 1} para liberar esta.</p> : (
        <>
          <p>{s === 'concluida' ? <>Melhor resultado: <strong>{p.melhorPercentual}%</strong>. Refazer é treino: vale XP de revisão e não custa corações.</>
            : <>Acerte pelo menos <strong>{e.config.percentualMinimo}%</strong> na primeira tentativa de cada {fase.tipo === 'artigo' ? 'lacuna' : 'questão'} para concluir.{p ? <> Seu melhor até agora: {p.melhorPercentual}%.</> : null}</>}</p>
          {aberta && <p>Você parou no item {aberta.resolvidos.length + 1} de {aberta.total}.</p>}
          {travada ? (
            <>
              <p className="alerta"><Icone nome="coracao" /> <span>Você está sem corações. <ContagemVida /></span></p>
              <button className="botao" onClick={() => abrirRevisao()}>Revisar e ganhar corações</button>
            </>
          ) : <button className="botao" onClick={() => abrir(false)}>{aberta ? 'Continuar' : s === 'concluida' ? 'Refazer fase' : 'Começar'}</button>}
          {aberta && !travada && <button className="botao botao-discreto" onClick={() => abrir(true)}>Recomeçar do início</button>}
        </>
      )}
      {fase.tipo === 'artigo' && <button className="botao botao-discreto" onClick={() => irPara(`/lei/${trilhaDe(fase.id).id}/${codigoDoArtigo(fase.artigo)}`)}>Ler o texto do artigo</button>}
    </Janela>
  )
}

function Bau({ modulo, indice, e }: { modulo: number; indice: number; e: EstadoPerfil }) {
  const [aviso, avisar] = useState(false)
  const pronto = moduloConcluido(e, modulo)
  const aberto = Boolean(e.baus[modulo])
  const abrir = () => {
    if (!pronto) return avisar(true)
    agir((x, t) => abrirBau(x, modulo, t))
    irPara(`/atividade/${CHAVE_REVISAO}`)
  }
  return (
    <li className={`parada-bau ${pronto ? 'pronto' : ''}`} style={{ top: indice * ALTURA }}>
      <button onClick={abrir}><Icone nome="bau" tamanho={26} /> Baú de Revisão{pronto && !aberto && <b>+{REGRAS.xpBau} XP</b>}</button>
      {aviso && <Janela titulo="Baú de Revisão" aoFechar={() => avisar(false)}><p>O baú abre quando todas as fases do módulo {numeroDoModulo(modulo)} estiverem concluídas. Ele traz uma revisão com os pontos em que você mais errou e +{REGRAS.xpBau} XP na primeira vez.</p></Janela>}
    </li>
  )
}

export function CartaoModulo({ modulo }: { modulo: number }) {
  const e = usePerfil()
  const [escolhendo, escolher] = useState(false)
  const m = moduloDe(modulo)
  const t = trilhaDe(modulo)
  const pct = percentualDoModulo(e, modulo)
  return (
    <section className="cartao cartao-modulo">
      <p className="apagado linha-lei">{t.lei} <button className="trocar-trilha" onClick={() => escolher(true)}>Trocar trilha <Icone nome="seta" tamanho={14} /></button></p>
      <h1>{t.nome}</h1>
      <p className="apagado" aria-live="polite">Unidade {numeroDoModulo(m.id)}: {m.tituloCurto} ({intervaloDeArtigos(m.id)})</p>
      <div className="cartao-progresso"><strong>{pct}% concluído</strong><Barra valor={pct} rotulo={`Progresso do módulo ${numeroDoModulo(m.id)}`} /></div>
      {escolhendo && <Janela titulo="Escolha a trilha" aoFechar={() => escolher(false)}><SeletorTrilhas aoEscolher={(x) => { escolher(false); abrirTrilha(x) }} /><p className="apagado">O progresso de cada trilha fica guardado. XP, corações e dias seguidos valem para todas.</p></Janela>}
    </section>
  )
}

export const irAoModulo = (m: number) => document.getElementById(`modulo-${m}`)?.scrollIntoView({ block: 'start' })

export function Trilha({ trilha, aoMudarModulo }: { trilha: DadosDaTrilha; aoMudarModulo: (m: number) => void }) {
  const e = usePerfil()
  const [detalhe, detalhar] = useState<Fase | null>(null)
  const ref = useRef<HTMLDivElement>(null)
  const atual = faseAtual(e, trilha)

  useEffect(() => {
    if (atual && numeroDaFase(atual.id) > 1) document.getElementById(`fase-${atual.id}`)?.scrollIntoView({ block: 'center', behavior: 'instant' })
    else if (atual) scrollTo({ top: 0, behavior: 'instant' })
    // Posiciona só ao abrir a página.
  }, [])

  useEffect(() => {
    // O módulo em destaque é o que cruza a linha logo abaixo do cartão fixo.
    const obs = new IntersectionObserver((vs) => { for (const v of vs) if (v.isIntersecting) aoMudarModulo(Number((v.target as HTMLElement).dataset.modulo)) }, { rootMargin: '-45% 0px -54% 0px' })
    ref.current!.querySelectorAll('[data-modulo]').forEach((s) => obs.observe(s))
    return () => obs.disconnect()
  }, [aoMudarModulo])

  return (
    <div className="trilha" ref={ref}>
      {trilha.modulos.map((m) => {
        const fases = trilha.fases.filter((f) => f.modulo === m.id)
        const feitas = fases.filter((f) => situacaoDaFase(e, f.id) === 'concluida').length
        return (
          <section key={m.id} data-modulo={m.id} id={`modulo-${m.id}`} aria-labelledby={`titulo-modulo-${m.id}`}>
            <h2 className="divisor" id={`titulo-modulo-${m.id}`}><span>Módulo {numeroDoModulo(m.id)}</span>{m.titulo}</h2>
            <ol className="paradas" style={{ height: fases.length * ALTURA + 96 }}>
              <Caminho total={fases.length} feitos={feitas} />
              {fases.map((f, i) => <No key={f.id} fase={f} indice={i} e={e} aoAbrir={detalhar} />)}
              <Bau modulo={m.id} indice={fases.length} e={e} />
            </ol>
          </section>
        )
      })}
      {!atual && <div className="final-trilha"><Coruja humor="feliz" tamanho={110} /><p>Você concluiu esta trilha! Mantenha o conteúdo vivo na aba Revisão.</p></div>}
      {detalhe && <DetalheFase fase={detalhe} aoFechar={() => detalhar(null)} />}
    </div>
  )
}

export const dicaDaFase = (id: number, n: number) => { const d = trilhaDe(id).dicas[id]; return d[n % d.length] }
