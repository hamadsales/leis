import type { ReactNode } from 'react'
import { ordinal } from '../data/artigos'
import type { Questao } from '../data/tipos'
import type { Trilha } from '../data/trilhas'
import type { Correcao, Marcacao } from '../dominio/estado'
import { Icone } from './Icone'
import { TextoArtigo } from './TextoArtigo'

/** Reaplica o negrito ou itálico do caderno original. */
function realcar(texto: string, destaques: Questao['destaques'], estilo: 'b' | 'i'): ReactNode {
  const d = destaques.find((x) => x.estilo === estilo && texto.includes(x.texto))
  if (!d) return texto
  const i = texto.lastIndexOf(d.texto)
  const Marca = estilo
  return <>{texto.slice(0, i)}<Marca>{d.texto}</Marca>{texto.slice(i + d.texto.length)}</>
}

const BASES = {
  lei: null,
  integracao: 'Exige outra norma ou interpretação: não está literal na',
  jurisprudencia: 'Depende de jurisprudência: não está na',
}

export function ExercicioQuestao({ trilha, questao, marcacao, correcao, aoMarcar }: { trilha: Trilha; questao: Questao; marcacao: Marcacao; correcao: Correcao | null; aoMarcar: (m: Marcacao) => void }) {
  const certa = correcao ? trilha.gabarito[questao.numero] : null
  const c = trilha.comentarios[questao.numero]
  return (
    <>
      <article className="cartao cartao-questao">
        <h2 className="etiqueta">Questão {String(questao.numero).padStart(2, '0')}</h2>
        <p className="origem">{questao.banca} · {questao.prova}</p>
        {questao.enunciado.map((p, i) => <p key={i} className="enunciado">{i === questao.enunciado.length - 1 ? realcar(p, questao.destaques, 'b') : realcar(p, questao.destaques, 'i')}</p>)}
      </article>
      <div className="alternativas" role="radiogroup" aria-label="Alternativas">
        {questao.alternativas.map((a) => {
          const marcada = marcacao[0] === a.letra
          const estado = certa ? (a.letra === certa ? 'certa' : marcada ? 'errada' : 'neutra') : marcada ? 'marcada' : ''
          return (
            <button key={a.letra} type="button" role="radio" aria-checked={marcada} disabled={correcao !== null} className={`alternativa ${estado}`} onClick={() => aoMarcar([a.letra])}>
              <b className="letra">{estado === 'certa' ? <Icone nome="check" tamanho={18} /> : estado === 'errada' ? <Icone nome="fechar" tamanho={16} /> : a.letra}</b>
              <span>{realcar(a.texto, questao.destaques, 'i')}</span>
            </button>
          )
        })}
      </div>
      {correcao && (
        <section className="cartao explicacao">
          <h3>Por que é a letra {certa}</h3>
          {BASES[c.base] && <p className="selo-base"><Icone nome="aviso" tamanho={18} /> <span>{BASES[c.base]} {trilha.lei}.</span></p>}
          <p>{c.texto}</p>
          {c.observacao && <p className="apagado">{c.observacao}</p>}
          {c.artigos.map((a) => <details key={a}><summary>Texto do art. {ordinal(a)}</summary><TextoArtigo trilha={trilha} artigo={a} /></details>)}
          <p className="nota-fonte">Gabarito do caderno {trilha.caderno}. A explicação foi escrita para este app com base na norma; não é comentário da banca.</p>
        </section>
      )}
    </>
  )
}
