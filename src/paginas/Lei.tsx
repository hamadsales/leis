import { useEffect } from 'react'
import lei from '../data/lei.json'
import { FASES, ordinal } from '../data/fases'
import { TextoArtigo } from '../componentes/TextoArtigo'
import { Voltar } from '../componentes/Voltar'

export function Lei({ artigo }: { artigo?: number }) {
  useEffect(() => { if (artigo) document.getElementById(`art-${artigo}`)?.scrollIntoView({ block: 'start' }) }, [artigo])
  return (
    <div className="pagina">
      <Voltar para="/" />
      <h1>Lei nº 12.153/2009</h1>
      <p className="apagado">Texto conferido com o Portal do Planalto em 25/12/2026. A página não registra alterações desde a publicação, só dois vetos. <a href="https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2009/lei/l12153.htm" target="_blank" rel="noreferrer">Abrir no Planalto</a></p>
      {lei.map((a) => {
        const f = FASES.find((x) => x.tipo === 'artigo' && x.artigo === a.artigo)!
        return <section key={a.artigo} id={`art-${a.artigo}`} className={`cartao artigo ${artigo === a.artigo ? 'em-foco' : ''}`}><h2>Art. {ordinal(a.artigo)} <small>{f.titulo}</small></h2><TextoArtigo artigo={a.artigo} /></section>
      })}
    </div>
  )
}
