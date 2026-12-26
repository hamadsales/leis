import { useMemo } from 'react'
import { CORRECOES } from '../data/correcoes'
import { faseDe, nomeDaFase, TRILHAS } from '../data/trilhas'
import { conferirEstrutura, conferirLacunas, conferirProgressao, conferirQuestoes, ESPERADO } from '../data/validacao'
import { Voltar } from '../componentes/Voltar'

const marcar = (t: string) => t.split(/(\[.+?\])/).map((p, i) => (p.startsWith('[') ? <mark key={i}>{p.slice(1, -1)}</mark> : p))

export function Registro() {
  const testes = useMemo(() => TRILHAS.map((t) => {
    const x = ESPERADO[t.id]
    return {
      trilha: t,
      itens: [
        [`${x.modulos} módulos, ${x.fases} fases e ${x.artigos.length} artigos`, conferirEstrutura(t)],
        [`${x.questoes - t.anuladas.length - t.foraDoRecorte.length} questões, cada uma em uma única fase e com gabarito`, conferirQuestoes(t)],
        ...(t.fases.some((f) => f.tipo === 'questoes' && f.nivel) ? [['Cada questão vem depois dos artigos que cobra, da mais fácil para a mais difícil', conferirProgressao(t)]] : []),
        [`${t.lacunas.length} exercícios de lacunas fiéis à lei, sem resposta exposta`, conferirLacunas(t)],
      ] as [string, string[]][],
    }
  }), [])
  const fora = TRILHAS.flatMap((t) => [...t.anuladas, ...t.foraDoRecorte].sort((a, b) => a - b).map((n) => ({ trilha: t, anulada: t.anuladas.includes(n), q: t.questoes.find((x) => x.numero === n)! })))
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
        <h3>Lei nº 9.099/1995, arts. 3º a 19, 60 a 83, 88 e 89</h3>
        <p>Texto em vigor no Portal do Planalto, igual ao da Câmara dos Deputados; Código Penal, Código de Processo Penal, Código de Processo Civil, ECA e Lei nº 11.340/2006 no Planalto; súmulas e decisões do STF e do STJ citadas nas explicações; caderno TEC Concursos com 72 questões da VUNESP e gabarito.</p>
        <p className="apagado">Para esta lei não houve PDF de planejamento: a divisão em módulos e fases, os níveis de dificuldade e os exercícios de fixação foram feitos para o app, com base na lei. O título impresso no caderno diz “Lei 9.099/15”; a lei é de 1995.</p>
        <p className="apagado">O caderno só tem questões da parte criminal. Por isso os arts. 3º a 19 têm exercícios de lacunas, mas não têm fases de questões.</p>
        <h3>Lei Complementar nº 1.111/2010 (Plano de Cargos e Carreiras)</h3>
        <p>PDF da lei enviado para a trilha, conferido com o texto compilado do site da Assembleia Legislativa; caderno NEAF Questões com 25 questões e gabarito.</p>
        <p className="apagado">Entraram todos os artigos, inclusive o 37-A, o 37-B e os três das Disposições Transitórias. Os anexos (tabelas de cargos e vencimentos) ficaram de fora.</p>
        <h3>Resolução TJSP nº 963/2025 (eproc)</h3>
        <p>Relatório de legislação enviado para a trilha, igual ao texto do portal de legislação do TJSP; caderno NEAF Questões com 44 questões e gabarito.</p>
        <h3>Resolução TJSP nº 850/2021 (teletrabalho)</h3>
        <p>Relatório de legislação enviado para a trilha, igual ao texto compilado do portal de legislação do TJSP; caderno NEAF Questões com 42 questões e gabarito.</p>
        <p className="apagado">No caderno, a questão 14 repete a 1, e a 15 repete a 2. Todas foram mantidas, em fases diferentes.</p>
        <p className="apagado">Nestas três trilhas também não houve PDF de planejamento: módulos, fases, níveis, exercícios de fixação e explicações foram feitos para o app.</p>
        <p className="apagado">Erros de digitação dos cadernos foram mantidos. As explicações não são comentários da banca.</p>
      </section>
      <section className="secao">
        <h2>Questões fora das fases <span className="contagem">{fora.length}</span></h2>
        {fora.map(({ trilha, anulada, q }) => (
          <details key={q.tecId} className="cartao correcao">
            <summary>Questão {q.numero} da {trilha.lei}: {anulada ? 'anulada' : 'fora do recorte'}</summary>
            <p className="apagado">{anulada ? 'O gabarito do caderno diz “Anulada”. Sem resposta oficial, ela não pode valer nota.' : 'Trata só do art. 90-A, que não faz parte desta trilha.'}</p>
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
