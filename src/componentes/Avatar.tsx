import { Coruja } from './Coruja'

export const AVATARES = ['coruja', '⚖️', '📚', '🎓', '🦁', '🐆', '🦜', '🌵', '🚀']

export function Avatar({ valor, tamanho = 44 }: { valor: string; tamanho?: number }) {
  return (
    <span className="avatar" style={{ width: tamanho, height: tamanho, fontSize: tamanho * 0.5 }}>
      {valor.startsWith('data:image/') ? <img src={valor} alt="" /> : valor === 'coruja' ? <Coruja tamanho={tamanho * 0.82} martelo={false} /> : <span aria-hidden="true">{valor}</span>}
    </span>
  )
}
