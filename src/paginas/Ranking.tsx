import { RANKING } from '../estado/ranking'
import { useBanco } from '../estado/loja'
import { irPara } from '../rotas'
import { Avatar } from '../componentes/Avatar'
import { Icone } from '../componentes/Icone'
import { numero } from '../componentes/Indicadores'

export function Ranking() {
  const linhas = RANKING.listar(useBanco(), Date.now())
  return (
    <div className="pagina">
      <h1>Ranking</h1>
      <p className="aviso-local"><b>Ranking local.</b> Mostra só os perfis criados neste aparelho. Não há servidor, então ninguém de fora aparece aqui.</p>
      <ol className="lista ranking">
        {linhas.map((l, i) => (
          <li key={l.id} className={`linha ${l.voce ? 'voce' : ''}`} aria-current={l.voce || undefined}>
            <b className={`posicao posicao-${i + 1}`}>{i + 1}</b>
            <Avatar valor={l.avatar} />
            <span className="linha-corpo"><b>{l.nome}{l.voce && <em> você</em>}</b><small className="linha-dados"><span><Icone nome="chama" tamanho={14} /> {l.chamas} {l.chamas === 1 ? 'dia' : 'dias'}</span><span>{l.progresso}% das trilhas</span></small></span>
            <strong className="linha-xp">{numero(l.xp)} XP</strong>
          </li>
        ))}
      </ol>
      {linhas.length === 1 && <p className="apagado">Alguém mais estuda neste aparelho? Crie outro perfil para comparar o progresso.</p>}
      <button className="botao botao-discreto" onClick={() => irPara('/ajustes')}>Gerenciar perfis</button>
    </div>
  )
}
