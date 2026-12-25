import { useMemo } from 'react'
import { CORRECOES } from '../data/correcoes'
import { faseDe, nomeDaFase, TRILHAS } from '../data/trilhas'
import { conferirEstrutura, conferirLacunas, conferirQuestoes, ESPERADO } from '../data/validacao'
import { Voltar } from '../componentes/Voltar'

const marcar = (t: string) => t.split(/(\[.+?\])/).map((p, i) => (p.startsWith('[') ? <mark key={i}>{p.slice(1, -1)}</mark> : p))

export function Registro() {
  const testes = useMemo(() => TRILHAS.map((t) => {
    const x = ESPERADO[t.id]
    return {
      trilha: t,
      itens: [
        [`${x.modulos} módulos, ${x.fases} fases e ${x.artigos.length} artigos`, conferirEstrutura(t)],
        [`${x.questoes - t.anuladas.length} questões, cada uma em uma única fase e com gabarito`, conferirQuestoes(t)],
        [`${t.lacunas.length} exercícios de lacunas fiéis à lei, sem resposta exposta`, conferirLacunas(t)],
      ] as [string, string[]][],
    }
  }), [])
  const anuladas = TRILHAS.flatMap((t) => t.anuladas.map((n) => ({ trilha: t, q: t.questoes.find((x) => x.numero === n)! })))
  return (
    <div className="pagina">
      <Voltar para="/ajustes" />
      <h1>Fontes e correções</h1>
      <section className="secao cartao">
        <h2>Conferência automática</h2>
        {testes.map(({ trilha, itens }) => (
          <div key={trilha.id}>
            <h3>{trilha.lei}</h3>
            <ul className="conferencia">{itens.map(([t, erros]) => <li key={t} className={erros.length ? 'erro' : 'verde'}>{erros.length ? `✗ ${t}: ${erros.join('; ')}` : `✓ ${t}`}</li>)}</ul>
          </div>
        ))}
        <p className="apagado">Roda agora, neste aparelho, sobre os dados do app.</p>
      </section>
      <section className="secao cartao">
        <h2>Fontes</h2>
        <h3>Lei nº 12.153/2009</h3>
        <p>Lei nº 12.153/2009 no Portal do Planalto; Lei nº 9.099/1995; Súmula 376 do STJ; caderno TEC Concursos com 68 questões da VUNESP e gabarito; PDF de planejamento da trilha.</p>
        <p className="apagado">As questões 67 e 68 têm quatro alternativas no original.</p>
        <h3>Lei nº 9.099/1995, arts. 60 a 92</h3>
        <p>Texto em vigor no Portal do Planalto, igual ao da Câmara dos Deputados; Código Penal, Código de Processo Penal, ECA e Lei nº 11.340/2006 no Planalto; súmulas e decisões do STF e do STJ citadas nas explicações; caderno TEC Concursos com 72 questões da VUNESP e gabarito.</p>
        <p className="apagado">Para esta lei não houve PDF de planejamento: a divisão em módulos e fases e os exercícios de fixação foram feitos para o app, com base na lei. O título impresso no caderno diz “Lei 9.099/15”; a lei é de 1995.</p>
        <p className="apagado">Erros de digitação dos cadernos foram mantidos. As explicações não são comentários da banca.</p>
      </section>
      <section className="secao">
        <h2>Questões fora das fases <span className="contagem">{anuladas.length}</span></h2>
        {anuladas.map(({ trilha, q }) => (
          <details key={q.tecId} className="cartao correcao">
            <summary>Questão {q.numero} da {trilha.lei}: anulada</summary>
            <p className="apagado">O gabarito do caderno diz “Anulada”. Sem resposta oficial, ela não pode valer nota.</p>
            <p className="apagado">{q.banca} · {q.prova}</p>
            {q.enunciado.map((p) => <p key={p}>{p}</p>)}
            <ul className="alternativas-lidas">{q.alternativas.map((a) => <li key={a.letra}><b>{a.letra})</b> {a.texto}</li>)}</ul>
          </details>
        ))}
      </section>
      <section className="secao">
        <h2>Mudanças em relação à trilha da Lei nº 12.153/2009 <span className="contagem">{CORRECOES.length}</span></h2>
        <p className="apagado">Dos 133 itens do planejamento, {133 - CORRECOES.length} entraram sem mudança. A palavra marcada é a lacuna.</p>
        {CORRECOES.map((c) => (
          <article key={`${c.fase}-${c.item}`} className="cartao correcao">
            <h3>{nomeDaFase(faseDe(c.fase))} <small>item {c.item} · {c.tipo}</small></h3>
            <p><b>Antes:</b> {marcar(c.antes)}</p><p><b>Agora:</b> {marcar(c.depois)}</p><p className="apagado">{c.motivo}</p>
          </article>
        ))}
      </section>
    </div>
  )
}
