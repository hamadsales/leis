import type { ReactNode } from 'react'

const TRACO = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

const DESENHOS = {
  menu: <g {...TRACO}><path d="M9 6h11M9 12h11M9 18h11" /><path d="M4 6h.01M4 12h.01M4 18h.01" strokeWidth="3" /></g>,
  chama: <><path fill="#ff8a1f" d="M12.6 1.8c.5 3.2-1 4.9-2.6 6.8-.6-1-.9-1.9-.8-3C6.300 7.600 4.200 10.700 4.200 14.200A7.800 7.800 0 0 0 12 22a7.800 7.800 0 0 0 7.800-7.800c0-5.300-3.700-8.400-7.200-12.400Z" /><path fill="#ffd34d" d="M12.200 11.200c-1.900 1.700-3.300 3.100-3.300 5.300A3.200 3.200 0 0 0 12 19.800a3.200 3.200 0 0 0 3.200-3.300c0-2.100-1.600-3.300-3-5.300Z" /></>,
  coracao: <path fill="currentColor" d="M12 21S2.500 15.300 2.500 8.700A5.200 5.200 0 0 1 12 5.800a5.200 5.200 0 0 1 9.500 2.900C21.500 15.300 12 21 12 21Z" />,
  coroa: <path fill="currentColor" d="M3 7.500 7.300 11 12 4l4.700 7L21 7.500 19.300 17H4.700L3 7.500ZM4.700 18.800h14.600V21H4.700z" />,
  check: <path {...TRACO} strokeWidth="3.400" d="m5 12.800 4.600 4.600L19.500 7" />,
  estrela: <path fill="currentColor" d="m12 2.300 3 6.200 6.800.9-5 4.700 1.300 6.700L12 17.500l-6.100 3.300 1.300-6.700-5-4.700 6.800-.9z" />,
  trofeu: <path fill="currentColor" d="M7 3h10v2h4v3.500a4.500 4.500 0 0 1-4.600 4.500A5.500 5.500 0 0 1 13.200 15v2.800H16V21H8v-3.200h2.800V15a5.500 5.500 0 0 1-3.200-2A4.500 4.500 0 0 1 3 8.500V5h4V3Zm0 4H5v1.500c0 1.200.8 2.200 2 2.400V7Zm10 0v3.900c1.200-.2 2-1.200 2-2.400V7h-2Z" />,
  cadeado: <path fill="currentColor" fillRule="evenodd" d="M7 10V7.500a5 5 0 0 1 10 0V10h.5A1.500 1.500 0 0 1 19 11.500v8a1.500 1.500 0 0 1-1.500 1.500h-11A1.500 1.500 0 0 1 5 19.500v-8A1.500 1.500 0 0 1 6.500 10H7Zm2.400 0h5.200V7.500a2.600 2.600 0 0 0-5.200 0V10Z" />,
  mapa: <path fill="currentColor" fillRule="evenodd" d="m2 5.500 6-2.300v15.300l-6 2.300V5.500Zm7.500-2.200 5 2v3.500a5 5 0 0 0-1 5.700l1 2v4.200l-5-2V3.300Zm6.500 2 6-2.300v6.500a5 5 0 0 0-6-2V5.300Zm2 3.700a3.700 3.700 0 0 1 3.700 3.700c0 2.700-3.700 6.800-3.700 6.800s-3.700-4.100-3.700-6.800A3.700 3.700 0 0 1 18 9Zm0 2.300a1.400 1.400 0 1 0 0 2.800 1.400 1.400 0 0 0 0-2.800Z" />,
  haltere: <g {...TRACO} strokeWidth="3"><path d="m8.500 15.500 7-7" /><path d="m4 13 7 7M2.800 17.500l3.700 3.700M13 4l7 7M17.500 2.800l3.700 3.700" /></g>,
  usuario: <path fill="currentColor" fillRule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 4a3.500 3.500 0 1 1 0 7 3.500 3.500 0 0 1 0-7Zm0 14a8 8 0 0 1-6.200-3c1-1.700 3.700-2.600 6.200-2.600s5.200.9 6.200 2.600A8 8 0 0 1 12 20Z" />,
  fechar: <path {...TRACO} strokeWidth="2.800" d="M5 5l14 14M19 5 5 19" />,
  bau: <path fill="currentColor" fillRule="evenodd" d="M6.500 4h11A3.500 3.500 0 0 1 21 7.500V11h-6.500V9.500h-5V11H3V7.500A3.500 3.500 0 0 1 6.500 4ZM3 12.500h6.500V15h5v-2.500H21V19a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-6.500Zm8-1.500h2v2.500h-2V11Z" />,
  engrenagem: <path fill="currentColor" fillRule="evenodd" d="m10.200 2-.5 2.600-1.900 1.100-2.500-.9-1.800 3.100 2 1.800v2.600l-2 1.800 1.800 3.100 2.500-.9 1.900 1.100.5 2.600h3.600l.5-2.600 1.900-1.100 2.500.9 1.800-3.100-2-1.800V9.700l2-1.800-1.800-3.100-2.500.9-1.900-1.100-.5-2.600h-3.600ZM12 7.800a3.200 3.200 0 1 1 0 6.400 3.200 3.200 0 0 1 0-6.400Z" />,
  livro: <path fill="currentColor" d="M3 4.500c3-.9 6-.6 8.200 1V20c-2.200-1.500-5.200-1.900-8.200-1V4.500Zm18 0c-3-.9-6-.6-8.200 1V20c2.200-1.500 5.200-1.900 8.200-1V4.500Z" />,
  alvo: <g {...TRACO}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4.500" /><circle cx="12" cy="12" r=".6" /></g>,
  escudo: <path fill="currentColor" d="M12 2 4 5v6c0 5.200 3.300 9.200 8 11 4.700-1.800 8-5.800 8-11V5l-8-3Z" />,
  baixar: <path {...TRACO} strokeWidth="2.6" d="M12 3v12m-5-5 5 5 5-5M4 20h16" />,
  seta: <path {...TRACO} d="m9 5 7 7-7 7" />,
  relogio: <g {...TRACO}><circle cx="12" cy="12" r="9" /><path d="M12 7v5.300l3.300 2" /></g>,
  nuvem: <path fill="currentColor" fillRule="evenodd" d="M7 20a5.500 5.500 0 0 1-.8-10.900A6.500 6.500 0 0 1 18.700 10 5 5 0 0 1 18 20H7Zm3.900-2.600 5.700-5.700-1.700-1.700-4 4-1.900-1.900-1.700 1.700 3.600 3.600Z" />,
  aviso: <path fill="currentColor" fillRule="evenodd" d="M12 2.500 23 21H1L12 2.500Zm-1.200 7v5.500h2.400V9.500h-2.400Zm0 7.200V19h2.400v-2.300h-2.400Z" />,
} satisfies Record<string, ReactNode>

export type NomeIcone = keyof typeof DESENHOS

export function Icone({ nome, tamanho = 20 }: { nome: NomeIcone; tamanho?: number }) {
  return <svg viewBox="0 0 24 24" width={tamanho} height={tamanho} aria-hidden="true" className="icone">{DESENHOS[nome]}</svg>
}

export const Bandeira = () => (
  <svg viewBox="0 0 38 28" width="34" height="25" aria-hidden="true">
    <rect width="38" height="28" rx="5" fill="#1d9b48" />
    <path d="M19 4 34 14 19 24 4 14Z" fill="#ffd93b" />
    <circle cx="19" cy="14" r="5.800" fill="#25408f" />
    <path d="M13.500 12.600c4-.8 7.800.2 11 3" stroke="#fff" strokeWidth="1.300" fill="none" />
  </svg>
)
