import { TRILHAS, type Trilha } from '../data/trilhas'
import { percentualGeral } from '../dominio/progresso'
import { usePerfil } from '../estado/loja'
import { useTrilha } from '../estado/trilha'

/** Lista das trilhas com o progresso de cada uma. */
export function SeletorTrilhas({ aoEscolher }: { aoEscolher: (t: Trilha) => void }) {
  const e = usePerfil()
  const aberta = useTrilha()
  return (
    <ul className="modulos trilhas">
      {TRILHAS.map((t) => (
        <li key={t.id}><button className={t === aberta ? 'atual' : ''} aria-current={t === aberta || undefined} onClick={() => aoEscolher(t)}>
          <span>{t.nome}<small>{t.lei}{t.recorte ? ` · ${t.recorte}` : ''}</small></span><em>{percentualGeral(e, t)}%</em>
        </button></li>
      ))}
    </ul>
  )
}
