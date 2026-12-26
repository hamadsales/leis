import type { Trilha } from '../data/trilhas'

export function TextoArtigo({ trilha, artigo }: { trilha: Trilha; artigo: number }) {
  const nota = trilha.notas[artigo]
  return (
    <div className="artigo-lei">
      {trilha.texto.find((a) => a.artigo === artigo)!.dispositivos.map((d, i) => {
        const m = /^(Art\. \d+(?:º|-[A-Z]\.|\.)|§ \d+º(?:-[A-Z]\.)?|Parágrafo único\.|[IVX]+ –|[a-e]\))\s?/.exec(d)
        return <p key={i} className={/^([IVX]+ –|[a-e]\))/.test(d) ? 'inciso' : ''}>{m && <b>{m[0]}</b>}{d.slice(m?.[0].length ?? 0)}</p>
      })}
      {nota && <p className="nota-artigo"><b>Nota do app:</b> {nota}</p>}
    </div>
  )
}
