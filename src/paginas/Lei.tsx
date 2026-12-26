import { useEffect } from 'react'
import { ordinal } from '../data/artigos'
import { TRILHAS, type Trilha } from '../data/trilhas'
import { TextoArtigo } from '../componentes/TextoArtigo'
import { Voltar } from '../componentes/Voltar'

export function Lei({ trilha, artigo }: { trilha: Trilha; artigo?: number }) {
  useEffect(() => {
    if (artigo) document.getElementById(`art-${artigo}`)?.scrollIntoView({ block: 'start', behavior: 'instant' })
    else scrollTo({ top: 0, behavior: 'instant' })
  }, [trilha, artigo])
  return (
    <div className="pagina">
      <Voltar para="/" />
      <h1>{trilha.lei}</h1>
      <nav className="opcoes-lei" aria-label="Escolher a lei">{TRILHAS.map((t) => <a key={t.id} href={`#/lei/${t.id}`} aria-current={t === trilha ? 'page' : undefined}>{t.leiCurta}</a>)}</nav>
      <p className="apagado">{trilha.recorte && `${trilha.recorte}. `}Texto conferido com o {trilha.fonte.site} em 25/12/2026. {trilha.fonte.nota} <a href={trilha.fonte.url} target="_blank" rel="noreferrer">Abrir a página oficial</a></p>
      {trilha.texto.map((a) => {
        const f = trilha.fases.find((x) => x.tipo === 'artigo' && x.artigo === a.artigo)!
        return <section key={a.artigo} id={`art-${a.artigo}`} className={`cartao artigo ${artigo === a.artigo ? 'em-foco' : ''}`}><h2>Art. {ordinal(a.artigo)} <small>{f.titulo}</small></h2><TextoArtigo trilha={trilha} artigo={a.artigo} /></section>
      })}
    </div>
  )
}
