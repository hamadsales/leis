import { useState } from 'react'
import { ordinal } from '../data/artigos'
import { faseDe, nomeDaFase, numeroDaFase, trilhaDe, type Trilha } from '../data/trilhas'
import { REGRAS } from '../dominio/config'
import { DIA } from '../dominio/datas'
import { itemDe } from '../dominio/itens'
import { cartoes, cartoesVencidos, dificuldades, fasesParaRever, palavrasPendentes } from '../dominio/progresso'
import { venceu, type CartaoRevisao } from '../dominio/revisao'
import { chaveDaFase, iniciarFase } from '../dominio/sessao'
import { agir, useAgora, usePerfil } from '../estado/loja'
import { irPara } from '../rotas'
import { Balao, Coruja } from '../componentes/Coruja'
import { Icone } from '../componentes/Icone'
import { abrirRevisao } from '../componentes/Indicadores'

const quando = (c: CartaoRevisao, agora: number) => {
  if (venceu(c, agora)) return 'revisar agora'
  const d = Math.ceil((c.venceEm - agora) / DIA)
  return d === 1 ? 'volta amanhã' : `volta em ${d} dias`
}

function Lista<T>({ titulo, itens, vazio, children }: { titulo: string; itens: T[]; vazio: string; children: (t: T) => React.ReactNode }) {
  const [tudo, mostrar] = useState(false)
  return (
    <section className="secao">
      <h2>{titulo} {itens.length > 0 && <span className="contagem">{itens.length}</span>}</h2>
      {itens.length ? <ul className="lista">{(tudo ? itens : itens.slice(0, 5)).map(children)}</ul> : <p className="apagado">{vazio}</p>}
      {itens.length > 5 && <button className="botao-texto" onClick={() => mostrar(!tudo)}>{tudo ? 'Mostrar menos' : `Mostrar todos (${itens.length})`}</button>}
    </section>
  )
}

export function Revisao() {
  const e = usePerfil()
  const agora = useAgora(30_000)
  const vencidos = cartoesVencidos(e, agora)
  const todos = cartoes(e)
  const questoes = todos.filter((c) => itemDe(c.id).tipo === 'questao')
  const treinarFase = (id: number) => { agir((x, t) => iniciarFase(x, id, t, false)); irPara(`/atividade/${chaveDaFase(id)}`) }
  const doArtigo = (t: Trilha, a: number) => todos.filter((c) => { const i = itemDe(c.id); return i.trilha === t && i.artigos[0] === a }).slice(0, REGRAS.tamanhoRevisao).map((c) => c.id)
  return (
    <div className="pagina">
      <h1>Revisão</h1>
      <section className="cartao destaque-revisao">
        <div>
          <strong className="numerao">{vencidos.length}</strong>
          <p>{vencidos.length === 0 ? 'Nada vencido agora.' : vencidos.length === 1 ? 'item para revisar agora' : 'itens para revisar agora'}</p>
        </div>
        <Coruja tamanho={84} humor={vencidos.length ? 'normal' : 'feliz'} />
        <button className="botao" onClick={() => abrirRevisao()}>{vencidos.length ? `Revisar ${Math.min(vencidos.length, REGRAS.tamanhoRevisao) === 1 ? '1 item' : 'agora'}` : 'Treinar mesmo assim'}</button>
      </section>
      <p className="apagado">O que você erra fica para revisar na hora. Depois de acertar, volta em 1, 3, 7, 14, 30 e 60 dias; um novo erro encurta o intervalo. Quem tem mais erros vem primeiro.</p>
      {!todos.length && <div className="fala"><Coruja humor="feliz" /><Balao>Nenhum erro por enquanto. Quando você errar, o item aparece aqui.</Balao></div>}

      <Lista titulo="Artigos com mais dificuldade" itens={dificuldades(e)} vazio="Os artigos em que você errar aparecem aqui.">
        {(d) => {
          const ids = doArtigo(d.trilha, d.artigo)
          return (
            <li key={`${d.trilha.id}/${d.artigo}`} className="linha">
              <span className="linha-corpo"><b>Art. {ordinal(d.artigo)} <em className="da-lei">{d.trilha.leiCurta}</em></b><small>{Math.round(d.taxa * 100)}% de erro · {d.erros} em {d.tentativas} respostas</small></span>
              {ids.length > 0 && <button className="botao-mini" onClick={() => abrirRevisao(ids, `Art. ${ordinal(d.artigo)} · ${d.trilha.leiCurta}`)}>Revisar</button>}
            </li>
          )
        }}
      </Lista>
      <Lista titulo="Palavras que você errou" itens={palavrasPendentes(e)} vazio="As palavras trocadas nas lacunas aparecem aqui até você acertá-las duas vezes seguidas.">
        {(p) => (
          <li key={`${p.item}-${p.lacuna}`} className="linha">
            <span className="linha-corpo"><small>Art. {ordinal(p.artigo)} · {itemDe(p.item).trilha.leiCurta} · {p.erros} {p.erros === 1 ? 'erro' : 'erros'}</small><span><s>{Object.entries(p.marcadas).sort((a, b) => b[1] - a[1])[0][0]}</s> → <b className="verde">{p.correta}</b></span></span>
            <button className="botao-mini" onClick={() => abrirRevisao([p.item], `Art. ${ordinal(p.artigo)}`)}>Praticar</button>
          </li>
        )}
      </Lista>
      <Lista titulo="Questões erradas" itens={questoes} vazio="As questões que você errar aparecem aqui.">
        {(c) => {
          const i = itemDe(c.id)
          if (i.tipo !== 'questao') return null
          return (
            <li key={c.id} className="linha">
              <span className="linha-corpo"><b>Questão {String(i.questao.numero).padStart(2, '0')} <em className="da-lei">{i.trilha.leiCurta}</em></b><small className="uma-linha">{i.questao.enunciado.at(-1)}</small><small>{c.erros} {c.erros === 1 ? 'erro' : 'erros'} · {quando(c, agora)}</small></span>
              <button className="botao-mini" onClick={() => abrirRevisao([c.id], `Questão ${i.questao.numero}`)}>Refazer</button>
            </li>
          )
        }}
      </Lista>
      <Lista titulo="Fases que pedem revisão" itens={fasesParaRever(e, agora)} vazio="Fases com erros vencidos ou sem prática há duas semanas aparecem aqui.">
        {(f) => (
          <li key={f.fase} className="linha">
            <span className="linha-corpo"><b>Fase {numeroDaFase(f.fase)} <em className="da-lei">{trilhaDe(f.fase).leiCurta}</em></b><small>{nomeDaFase(faseDe(f.fase))}</small><small>{f.pendentes ? `${f.pendentes} ${f.pendentes === 1 ? 'item vencido' : 'itens vencidos'}` : `${f.diasSemPraticar} dias sem praticar`}</small></span>
            <button className="botao-mini" onClick={() => treinarFase(f.fase)}>{e.fases[f.fase]?.concluidaEm ? 'Refazer' : 'Abrir'}</button>
          </li>
        )}
      </Lista>
      <p className="nota-fonte"><Icone nome="coracao" tamanho={14} /> Revisar nunca custa corações, e cada {REGRAS.acertosRevisaoPorVida} acertos devolvem um.</p>
    </div>
  )
}
