import { useMemo } from 'react'
import { CORRECOES } from '../data/correcoes'
import { faseDe, nomeDaFase } from '../data/fases'
import { conferirEstrutura, conferirLacunas, conferirQuestoes } from '../data/validacao'
import { Voltar } from '../componentes/Voltar'

const marcar = (t: string) => t.split(/(\[.+?\])/).map((p, i) => (p.startsWith('[') ? <mark key={i}>{p.slice(1, -1)}</mark> : p))

export function Registro() {
  const testes = useMemo(() => [
    ['8 módulos, 33 fases e 28 artigos', conferirEstrutura()],
    ['68 questões, cada uma em uma única fase e com gabarito', conferirQuestoes()],
    ['Lacunas fiéis à lei e à trilha, sem resposta exposta', conferirLacunas()],
  ] as const, [])
  return (
    <div className="pagina">
      <Voltar para="/ajustes" />
      <h1>Fontes e correções</h1>
      <section className="secao cartao">
        <h2>Conferência automática</h2>
        <ul className="conferencia">{testes.map(([t, erros]) => <li key={t} className={erros.length ? 'erro' : 'verde'}>{erros.length ? `✗ ${t}: ${erros.join('; ')}` : `✓ ${t}`}</li>)}</ul>
        <p className="apagado">Roda agora, neste aparelho, sobre os dados do app.</p>
      </section>
      <section className="secao cartao">
        <h2>Fontes</h2>
        <p>Lei nº 12.153/2009 no Portal do Planalto; Lei nº 9.099/1995; Súmula 376 do STJ; caderno TEC Concursos com 68 questões da VUNESP e gabarito; PDF de planejamento da trilha.</p>
        <p className="apagado">As questões 67 e 68 têm quatro alternativas no original. Erros de digitação do caderno foram mantidos.</p>
      </section>
      <section className="secao">
        <h2>Mudanças em relação à trilha <span className="contagem">{CORRECOES.length}</span></h2>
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
