import lei from '../data/lei.json'
import { NOTAS_ARTIGO } from '../data/mensagens'

export function TextoArtigo({ artigo }: { artigo: number }) {
  return (
    <div className="artigo-lei">
      {lei[artigo - 1].dispositivos.map((d, i) => {
        const m = /^(Art\. \d+[º.]|§ \d+º|Parágrafo único\.|[IVX]+ –)\s?/.exec(d)
        return <p key={i} className={/^[IVX]+ –/.test(d) ? 'inciso' : ''}>{m && <b>{m[0]}</b>}{d.slice(m?.[0].length ?? 0)}</p>
      })}
      {NOTAS_ARTIGO[artigo] && <p className="nota-artigo"><b>Nota do app:</b> {NOTAS_ARTIGO[artigo]}</p>}
    </div>
  )
}
