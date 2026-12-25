import { useEffect, useMemo, useRef, useState } from 'react'
import { paragrafosDe, respostasDe } from '../data/lacunas'
import type { ExercicioLacuna } from '../data/tipos'
import type { Correcao, Marcacao } from '../dominio/estado'
import { embaralhar } from '../dominio/embaralhar'

interface Arrasto { valor: string; origem: number | null; x: number; y: number; alvo: number | null }

const LIMIAR = 7

export function ExercicioLacunas({ lei, exercicio, semente, marcacao, correcao, aoMarcar }: {
  lei: string; exercicio: ExercicioLacuna; semente: string; marcacao: Marcacao; correcao: Correcao | null; aoMarcar: (m: Marcacao) => void
}) {
  const paragrafos = useMemo(() => paragrafosDe(exercicio), [exercicio])
  const opcoes = useMemo(() => embaralhar([...respostasDe(exercicio), ...exercicio.distratores], semente + exercicio.id), [exercicio, semente])
  const [ativa, ativar] = useState<number | null>(null)
  const [arrasto, arrastar] = useState<Arrasto | null>(null)
  const inicio = useRef<{ x: number; y: number; id: number } | null>(null)
  const arrastou = useRef(false)
  const travado = correcao !== null
  const arrastando = arrasto !== null
  const ponteiroY = useRef(0)

  // Em telas baixas, o texto rola quando a palavra chega perto da borda.
  useEffect(() => {
    if (!arrastando) return
    const corpo = document.querySelector('.atividade-corpo')
    const t = setInterval(() => {
      if (!corpo) return
      const r = corpo.getBoundingClientRect()
      if (ponteiroY.current < r.top + 70) corpo.scrollBy({ top: -9, behavior: 'instant' })
      else if (ponteiroY.current > r.bottom - 50) corpo.scrollBy({ top: 9, behavior: 'instant' })
    }, 16)
    return () => clearInterval(t)
  }, [arrastando])

  const alvoAtual = ativa !== null && marcacao[ativa] === null ? ativa : marcacao.indexOf(null)

  const colocar = (valor: string, destino: number, origem: number | null) => {
    if (origem === destino) return
    const m = [...marcacao]
    if (origem !== null) m[origem] = m[destino] // entre lacunas, troca as palavras
    m[destino] = valor
    aoMarcar(m)
    ativar(null)
  }
  const retirar = (i: number) => {
    const m = [...marcacao]
    m[i] = null
    aoMarcar(m)
    ativar(i)
  }

  const lacunaEm = (x: number, y: number) => {
    const el = document.elementFromPoint(x, y)?.closest<HTMLElement>('[data-lacuna]')
    return el ? Number(el.dataset.lacuna) : null
  }

  const gestos = (valor: string | null, origem: number | null) => (travado || valor === null ? {} : {
    onPointerDown: (ev: React.PointerEvent) => {
      if (ev.button !== 0 || inicio.current) return
      inicio.current = { x: ev.clientX, y: ev.clientY, id: ev.pointerId }
      arrastou.current = false
      ev.currentTarget.setPointerCapture(ev.pointerId)
    },
    onPointerMove: (ev: React.PointerEvent) => {
      const i = inicio.current
      if (!i || i.id !== ev.pointerId) return
      if (!arrastou.current && Math.hypot(ev.clientX - i.x, ev.clientY - i.y) < LIMIAR) return
      arrastou.current = true
      ponteiroY.current = ev.clientY
      arrastar({ valor, origem, x: ev.clientX, y: ev.clientY, alvo: lacunaEm(ev.clientX, ev.clientY) })
    },
    onPointerUp: (ev: React.PointerEvent) => {
      if (inicio.current?.id !== ev.pointerId) return
      inicio.current = null
      if (!arrastou.current) return
      const alvo = lacunaEm(ev.clientX, ev.clientY)
      if (alvo !== null) colocar(valor, alvo, origem)
      else if (origem !== null) retirar(origem)
      arrastar(null)
    },
    onPointerCancel: () => { inicio.current = null; arrastou.current = false; arrastar(null) },
  })

  /** Ignora o clique que o navegador dispara ao soltar um arrasto. */
  const aoTocar = (f: () => void) => () => {
    if (arrastou.current) { arrastou.current = false; return }
    f()
  }

  return (
    <>
      <article className="cartao cartao-lei">
        <h2 className="etiqueta">{exercicio.dispositivo}{exercicio.dispositivo.includes(',') ? ',' : ''} da {lei}</h2>
        {paragrafos.map((p, k) => (
          <p key={k} className="texto-lei">
            {p.map((t, j) => {
              if (t.tipo === 'texto') return <span key={j}>{t.valor}</span>
              const i = t.indice
              const valor = marcacao[i]
              const estado = correcao ? (correcao.detalhes[i] ? 'certa' : 'errada') : valor ? 'cheia' : i === alvoAtual ? 'ativa' : ''
              return (
                <button key={j} type="button" data-lacuna={i} disabled={travado}
                  className={`lacuna ${estado} ${arrasto?.alvo === i ? 'sobre' : ''} ${arrasto?.origem === i ? 'saindo' : ''}`}
                  aria-label={valor ? `Lacuna ${i + 1}: ${valor}${correcao ? (correcao.detalhes[i] ? ', certa' : ', errada') : '. Toque para retirar'}` : `Lacuna ${i + 1}, vazia`}
                  onClick={aoTocar(() => (valor ? retirar(i) : ativar(i)))} {...gestos(valor, i)}>
                  {valor ?? `(${i + 1})`}
                </button>
              )
            })}
          </p>
        ))}
      </article>
      <div className="banco" role="group" aria-label="Banco de palavras">
        {opcoes.map((o) => {
          const usada = marcacao.includes(o)
          return (
            <button key={o} type="button" className={`palavra ${usada ? 'usada' : ''} ${arrasto?.valor === o && arrasto.origem === null ? 'saindo' : ''}`} disabled={usada || travado}
              onClick={aoTocar(() => { if (alvoAtual >= 0) colocar(o, alvoAtual, null) })} {...gestos(usada ? null : o, null)}>
              {o}
            </button>
          )
        })}
      </div>
      {arrasto && <div className="palavra fantasma" style={{ left: arrasto.x, top: arrasto.y }} aria-hidden="true">{arrasto.valor}</div>}
    </>
  )
}
