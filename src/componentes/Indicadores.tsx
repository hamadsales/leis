import { useState } from 'react'
import { REGRAS } from '../dominio/config'
import { DIA, diaLocal, maiorSequencia, sequenciaDeDias } from '../dominio/datas'
import { CONQUISTAS } from '../dominio/conquistas'
import { msParaProximaVida } from '../dominio/vidas'
import { montarRevisao } from '../dominio/progresso'
import { iniciarRevisao, CHAVE_REVISAO } from '../dominio/sessao'
import { agir, useAgora, usePerfil, useVidas } from '../estado/loja'
import { trilhaAberta } from '../estado/trilha'
import { irPara } from '../rotas'
import { Icone } from './Icone'
import { Janela } from './Janela'

export const relogio = (ms: number) => {
  const s = Math.ceil(ms / 1000)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}
export const numero = (n: number) => n.toLocaleString('pt-BR')

export function abrirRevisao(ids?: string[], titulo?: string) {
  agir((e, t) => iniciarRevisao(e, t, ids ?? montarRevisao(e, t, trilhaAberta().fases[0].id), titulo))
  irPara(`/atividade/${CHAVE_REVISAO}`)
}

export function ContagemVida() {
  const v = useVidas()
  const agora = useAgora()
  const ms = msParaProximaVida(v, agora)
  return ms === null ? <>Seus corações estão completos.</> : <>Próximo coração em <strong>{relogio(ms)}</strong>.</>
}

type Qual = 'chamas' | 'xp' | 'vidas' | 'coroas'

export function Indicadores() {
  const p = usePerfil()
  const vidas = useVidas()
  const agora = useAgora(30_000)
  const [aberto, abrir] = useState<Qual | null>(null)
  const chamas = sequenciaDeDias(p.diasDeEstudo, agora)
  const coroas = CONQUISTAS.filter((c) => p.conquistas[c.id]).length
  return (
    <>
      <button className="indicador ind-chama" onClick={() => abrir('chamas')} aria-label={`${chamas} dias seguidos de estudo`}><Icone nome="chama" /> {chamas}</button>
      <button className="indicador ind-xp" onClick={() => abrir('xp')} aria-label={`${p.xp} pontos de experiência`}>{numero(p.xp)} XP</button>
      <button className="indicador ind-vida" onClick={() => abrir('vidas')} aria-label={p.config.vidasAtivas ? `${vidas.quantidade} corações` : 'Corações desligados'}><Icone nome="coracao" /> {p.config.vidasAtivas ? vidas.quantidade : '∞'}</button>
      <button className="indicador ind-coroa" onClick={() => abrir('coroas')} aria-label={`${coroas} conquistas`}><Icone nome="coroa" /> {coroas}</button>
      {aberto === 'chamas' && (
        <Janela titulo="Sequência de estudos" aoFechar={() => abrir(null)}>
          <p>{chamas > 0 ? <>Você está há <strong>{chamas} {chamas === 1 ? 'dia' : 'dias'}</strong> estudando sem falhar.</> : 'Responda a uma atividade hoje para acender a chama.'}</p>
          <ul className="semana">
            {Array.from({ length: 7 }, (_, i) => agora - (6 - i) * DIA).map((ms) => {
              const feito = p.diasDeEstudo.includes(diaLocal(ms))
              return <li key={ms} className={feito ? 'feito' : ''}><span>{new Date(ms).toLocaleDateString('pt-BR', { weekday: 'short' }).slice(0, 3)}</span><i>{feito ? <Icone nome="check" tamanho={16} /> : new Date(ms).getDate()}</i></li>
            })}
          </ul>
          <p className="apagado">Cada dia do calendário com atividade vale uma chama. Maior sequência: {maiorSequencia(p.diasDeEstudo)}.</p>
        </Janela>
      )}
      {aberto === 'xp' && (
        <Janela titulo={`${numero(p.xp)} XP`} aoFechar={() => abrir(null)}>
          <dl className="regras">
            <div><dt>Acerto em fase nova</dt><dd>+{REGRAS.xpAcerto}</dd></div>
            <div><dt>Acerto em revisão, treino ou repetição</dt><dd>+{REGRAS.xpRevisao}</dd></div>
            <div><dt>A cada {REGRAS.sequenciaParaBonus} acertos seguidos</dt><dd>+{REGRAS.xpBonusSequencia}</dd></div>
            <div><dt>Fase concluída</dt><dd>+{REGRAS.xpFaseConcluida}</dd></div>
            <div><dt>Fase com 100%</dt><dd>+{REGRAS.xpFasePerfeita}</dd></div>
            <div><dt>Baú de revisão do módulo</dt><dd>+{REGRAS.xpBau}</dd></div>
          </dl>
        </Janela>
      )}
      {aberto === 'vidas' && (
        <Janela titulo="Corações" aoFechar={() => abrir(null)}>
          {p.config.vidasAtivas ? (
            <>
              <div className="fileira-vidas" aria-hidden="true">{Array.from({ length: REGRAS.vidasMaximas }, (_, i) => <span key={i} className={i < vidas.quantidade ? 'cheio' : ''}><Icone nome="coracao" tamanho={34} /></span>)}</div>
              <p><ContagemVida /></p>
              <p className="apagado">Errar ou pular em uma fase nova custa um coração. Um coração volta a cada {REGRAS.minutosPorVida} minutos ou a cada {REGRAS.acertosRevisaoPorVida} acertos na Revisão. Revisões e treinos não custam nada.</p>
              <button className="botao" onClick={() => abrirRevisao()}>Revisar agora</button>
            </>
          ) : <p>Os corações estão desligados nos ajustes. Você pode errar à vontade.</p>}
        </Janela>
      )}
      {aberto === 'coroas' && (
        <Janela titulo="Conquistas" aoFechar={() => abrir(null)}>
          <p>Você ganhou <strong>{coroas}</strong> de {CONQUISTAS.length} coroas. Cada conquista vale uma.</p>
          <button className="botao" onClick={() => { abrir(null); irPara('/perfil') }}>Ver conquistas</button>
        </Janela>
      )}
    </>
  )
}
