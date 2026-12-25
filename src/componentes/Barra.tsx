export function Barra({ valor, rotulo, marcador = false }: { valor: number; rotulo: string; marcador?: boolean }) {
  const v = Math.max(0, Math.min(100, valor))
  return (
    <div className={`barra ${marcador ? 'barra-marcador' : ''}`} role="progressbar" aria-label={rotulo} aria-valuenow={Math.round(v)} aria-valuemin={0} aria-valuemax={100}>
      <div className="barra-cheia" style={{ width: `${v}%` }} />
      {marcador && <span className="barra-selo" style={{ left: `${v}%` }}><svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path fill="#eafff3" d="m12 2.300 3 6.200 6.800.9-5 4.700 1.300 6.700L12 17.500l-6.100 3.300 1.300-6.700-5-4.700 6.800-.9z" /></svg></span>}
    </div>
  )
}
