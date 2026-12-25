import { useEffect, useRef, type ReactNode } from 'react'
import { Icone } from './Icone'

/** Janela modal nativa: prende o foco, fecha com Esc e com toque fora. */
export function Janela({ titulo, aoFechar, children, tipo = 'folha' }: { titulo: string; aoFechar: () => void; children: ReactNode; tipo?: 'folha' | 'gaveta' }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current!
    d.showModal()
    return () => d.close()
  }, [])
  return (
    <dialog ref={ref} className={`janela janela-${tipo}`} aria-label={titulo} onCancel={(e) => { e.preventDefault(); aoFechar() }}
      onClick={(e) => { if (e.target === e.currentTarget) aoFechar() }}>
      <div className="janela-corpo">
        <header className="janela-topo">
          <h2>{titulo}</h2>
          <button className="botao-icone" onClick={aoFechar} aria-label="Fechar"><Icone nome="fechar" /></button>
        </header>
        {children}
      </div>
    </dialog>
  )
}
