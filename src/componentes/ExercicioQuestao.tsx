import type { ReactNode } from 'react'
import { COMENTARIOS } from '../data/comentarios'
import { ordinal } from '../data/fases'
import type { Questao } from '../data/tipos'
import type { Correcao, Marcacao } from '../dominio/estado'
import { GABARITO } from '../dominio/itens'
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
  integracao: 'Exige outra norma ou interpretação: não está literal na Lei nº 12.153/2009.',
  jurisprudencia: 'Depende de jurisprudência: não está na Lei nº 12.153/2009.',
}

export function ExercicioQuestao({ questao, marcacao, correcao, aoMarcar }: { questao: Questao; marcacao: Marcacao; correcao: Correcao | null; aoMarcar: (m: Marcacao) => void }) {
  const certa = correcao ? GABARITO[questao.numero] : null
  const c = COMENTARIOS[questao.numero]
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
          {BASES[c.base] && <p className="selo-base"><Icone nome="aviso" tamanho={18} /> <span>{BASES[c.base]}</span></p>}
          <p>{c.texto}</p>
          {c.observacao && <p className="apagado">{c.observacao}</p>}
          {c.artigos.map((a) => <details key={a}><summary>Texto do art. {ordinal(a)}</summary><TextoArtigo artigo={a} /></details>)}
          <p className="nota-fonte">Gabarito do caderno TEC Concursos. A explicação foi escrita para este app com base na lei; não é comentário da banca.</p>
        </section>
      )}
    </>
  )
}
