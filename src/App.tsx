import { useCallback, useEffect, useState } from 'react'
import { lerArtigo } from './data/artigos'
import { intervaloDeArtigos, numeroDoModulo, trilhaPorId, type Trilha as DadosDaTrilha } from './data/trilhas'
import { cartoesVencidos, percentualDoModulo } from './dominio/progresso'
import { usePerfil } from './estado/loja'
import { noApk, useConviteAndroid } from './estado/android'
import { useSincronizacao } from './estado/sincronizacao'
import { abrirTrilha, useTrilha } from './estado/trilha'
import { irPara, useRota } from './rotas'
import { Bandeira, Icone, type NomeIcone } from './componentes/Icone'
import { Indicadores } from './componentes/Indicadores'
import { Janela } from './componentes/Janela'
import { SeletorTrilhas } from './componentes/SeletorTrilhas'
import { EstadoNuvem } from './componentes/Sincronizacao'
import { Ajustes } from './paginas/Ajustes'
import { Android, ConviteAndroid } from './paginas/Android'
import { Atividade } from './paginas/Atividade'
import { Lei } from './paginas/Lei'
import { Perfil } from './paginas/Perfil'
import { Ranking } from './paginas/Ranking'
import { Registro } from './paginas/Registro'
import { Revisao } from './paginas/Revisao'
import { CartaoModulo, irAoModulo, Trilha } from './paginas/Trilha'

const ABAS: { rota: string; nome: string; icone: NomeIcone }[] = [
  { rota: '/', nome: 'Trilhas', icone: 'mapa' },
  { rota: '/revisao', nome: 'Revisão', icone: 'haltere' },
  { rota: '/ranking', nome: 'Ranking', icone: 'trofeu' },
  { rota: '/perfil', nome: 'Perfil', icone: 'usuario' },
]

function ListaModulos({ trilha, atual, aoEscolher }: { trilha: DadosDaTrilha; atual: number | null; aoEscolher: (m: number) => void }) {
  const e = usePerfil()
  return (
    <ul className="modulos">
      {trilha.modulos.map((m) => (
        <li key={m.id}><button className={m.id === atual ? 'atual' : ''} onClick={() => aoEscolher(m.id)}>
          <b>{numeroDoModulo(m.id)}</b><span>{m.titulo}<small>{intervaloDeArtigos(m.id)}</small></span><em>{percentualDoModulo(e, m.id)}%</em>
        </button></li>
      ))}
    </ul>
  )
}

export function App() {
  const rota = useRota()
  const e = usePerfil()
  const { falha } = useSincronizacao()
  const trilha = useTrilha()
  const convidar = useConviteAndroid()
  const [visto, definirModulo] = useState(1)
  // Ao trocar de trilha, o cartão começa no primeiro módulo dela até a rolagem dizer outra coisa.
  const modulo = trilha.modulos.some((m) => m.id === visto) ? visto : trilha.modulos[0].id
  const [menu, abrirMenu] = useState(false)
  const mudarModulo = useCallback((m: number) => definirModulo(m), [])
  const [, base, parametro, segundo] = rota.split('/')

  useEffect(() => { document.documentElement.classList.toggle('sem-animacao', !e.config.animacoes) }, [e.config.animacoes])
  useEffect(() => { if (base !== '' && base !== 'lei') scrollTo({ top: 0, behavior: 'instant' }) }, [base])

  if (base === 'atividade' && parametro) return <Atividade key={parametro} chave={parametro} />

  const paginas: Record<string, React.ReactNode> = {
    '': <Trilha key={`${e.id}/${trilha.id}`} trilha={trilha} aoMudarModulo={mudarModulo} />,
    revisao: <Revisao />, ranking: <Ranking />, perfil: <Perfil key={e.id} />, ajustes: <Ajustes />, registro: <Registro />, android: <Android />,
    lei: <Lei trilha={trilhaPorId(parametro) ?? trilha} artigo={segundo ? lerArtigo(segundo) : undefined} />,
  }
  const naTrilha = !(base in paginas) || base === ''
  const vencidos = cartoesVencidos(e, Date.now()).length
  const escolher = (m: number) => {
    abrirMenu(false)
    if (naTrilha) irAoModulo(m)
    else { irPara('/'); setTimeout(() => irAoModulo(m), 60) }
  }
  const mudarTrilha = (t: DadosDaTrilha) => { abrirMenu(false); abrirTrilha(t); if (!naTrilha) irPara('/') }
  const abaDe: Record<string, string> = { ajustes: '/perfil', registro: '/perfil', lei: '/', android: '/' }
  const ativa = abaDe[base] ?? `/${base}`

  return (
    <div className="app">
      <header className="topo">
        <button className="botao-icone com-borda" onClick={() => abrirMenu(true)} aria-label="Abrir menu"><Icone nome="menu" /></button>
        <button className="bandeira" onClick={() => irPara('/lei')} aria-label={`Ler a ${trilha.lei}`}><Bandeira /></button>
        <span className="espaco" />
        <Indicadores />
      </header>
      <nav className="abas" aria-label="Principal">
        {ABAS.map((a) => (
          <a key={a.rota} href={`#${a.rota}`} aria-current={ativa === a.rota ? 'page' : undefined}>
            <span className="aba-icone"><Icone nome={a.icone} tamanho={28} />{a.rota === '/revisao' && vencidos > 0 && <i>{vencidos > 99 ? '99+' : vencidos}</i>}{a.rota === '/perfil' && (falha === 'token' || falha === 'permissao') && <i aria-label="O progresso parou de ser salvo no GitHub">!</i>}</span>{a.nome}
          </a>
        ))}
      </nav>
      <main className="conteudo">
        {naTrilha && <div className="fixo"><CartaoModulo modulo={modulo} /><EstadoNuvem />{convidar && <ConviteAndroid />}</div>}
        {paginas[base] ?? paginas['']}
      </main>
      <aside className="lateral"><h2>Trilhas</h2><SeletorTrilhas aoEscolher={mudarTrilha} /><h2>Módulos</h2><ListaModulos trilha={trilha} atual={naTrilha ? modulo : null} aoEscolher={escolher} /></aside>
      {menu && (
        <Janela titulo="Trilhas" tipo="gaveta" aoFechar={() => abrirMenu(false)}>
          <SeletorTrilhas aoEscolher={mudarTrilha} />
          <h2>Módulos da {trilha.lei}</h2>
          <ListaModulos trilha={trilha} atual={naTrilha ? modulo : null} aoEscolher={escolher} />
          <div className="menu-extra">
            <button onClick={() => { abrirMenu(false); irPara('/lei') }}><Icone nome="livro" /> Texto da lei</button>
            <button onClick={() => { abrirMenu(false); irPara('/registro') }}><Icone nome="escudo" /> Fontes e correções</button>
            <button onClick={() => { abrirMenu(false); irPara('/ajustes') }}><Icone nome="engrenagem" /> Ajustes</button>
            {!noApk && <button onClick={() => { abrirMenu(false); irPara('/android') }}><Icone nome="baixar" /> Aplicativo para Android</button>}
          </div>
        </Janela>
      )}
    </div>
  )
}
