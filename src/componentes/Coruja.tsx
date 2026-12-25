export type Humor = 'normal' | 'feliz' | 'triste'

/** Doutora Juris: coruja de toga e jabô, mascote própria do aplicativo. */
export function Coruja({ humor = 'normal', tamanho = 84, martelo = true }: { humor?: Humor; tamanho?: number; martelo?: boolean }) {
  return (
    <svg viewBox="0 0 132 136" width={tamanho} height={(tamanho * 136) / 132} className={`coruja coruja-${humor}`} role="img" aria-label="Coruja Juris">
      <ellipse cx="72" cy="130" rx="34" ry="5" fill="#000" opacity=".28" />
      <g stroke="#f2a33a" strokeWidth="5" strokeLinecap="round"><path d="M60 120v7m-6 0h12M84 120v7m-6 0h12" /></g>
      {/* asa direita e corpo */}
      <path d="M108 66c12 10 15 28 6 43-8-4-14-14-14-26z" fill="#6d4426" />
      <path d="M72 26c26 0 40 19 40 48 0 30-16 48-40 48s-40-18-40-48c0-29 14-48 40-48Z" fill="#8c5a33" />
      {/* toga */}
      <path d="M33 82c8 7 22 11 39 11s31-4 39-11c-1 26-16 41-39 41S34 108 33 82Z" fill="#262b45" />
      <path d="M72 93 60 122c4 1 8 1 12 1s8 0 12-1L72 93Z" fill="#343b60" />
      <path d="M33 82c8 7 22 11 39 11s31-4 39-11" fill="none" stroke="#e0b64c" strokeWidth="3" />
      {/* jabô */}
      <path d="M64 87h16l5 13-6 1 3 9-10 3-10-3 3-9-6-1z" fill="#fff" /><path d="M72 90v20M66 99h12" stroke="#cfd5e6" strokeWidth="1.800" />
      {/* tufos e disco facial */}
      <path d="M36 40C30 30 29 18 33 10c7 4 15 10 20 18zM108 40c6-10 7-22 3-30-7 4-15 10-20 18z" fill="#6d4426" />
      <path d="M72 38c7-9 32-8 32 16 0 18-14 28-32 32-18-4-32-14-32-32 0-24 25-25 32-16Z" fill="#f0d2a4" />
      {/* olhos */}
      {humor === 'feliz' ? (
        <g fill="none" stroke="#2a1c12" strokeWidth="4.500" strokeLinecap="round"><path d="M49 57c2-7 12-7 14 0M81 57c2-7 12-7 14 0" /></g>
      ) : (
        <g>
          <circle cx="56" cy="55" r="12" fill="#fff" /><circle cx="88" cy="55" r="12" fill="#fff" />
          <g className="coruja-pupilas" fill="#2a1c12"><circle cx="58" cy={humor === 'triste' ? 58 : 55} r="7" /><circle cx="86" cy={humor === 'triste' ? 58 : 55} r="7" /></g>
          <circle cx="60.500" cy="52" r="2.400" fill="#fff" /><circle cx="88.500" cy="52" r="2.400" fill="#fff" />
        </g>
      )}
      {humor === 'triste' && <path d="M44 40l14-5M100 40l-14-5" stroke="#6d4426" strokeWidth="4.500" strokeLinecap="round" />}
      <g fill="none" stroke="#a56bff" strokeWidth="3.600"><circle cx="56" cy="55" r="14.500" /><circle cx="88" cy="55" r="14.500" /><path d="M70.500 53.500c1-1 2-1 3 0" /></g>
      <path d="M66 66c3-3 9-3 12 0l-6 11z" fill="#f2a33a" />
      {/* asa esquerda com o martelo */}
      {martelo && (
        <g className="coruja-martelo">
          <path d="M15 62 38 92" stroke="#c98b45" strokeWidth="5" strokeLinecap="round" />
          <g transform="rotate(-38 14 58)"><rect x="-3" y="48" width="34" height="18" rx="4" fill="#a8652d" /><path d="M4 48v18M24 48v18" stroke="#ffcf5c" strokeWidth="3.500" /></g>
        </g>
      )}
      <path d="M36 66c-11 9-13 24-3 36 7-4 12-12 12-23z" fill="#6d4426" />
    </svg>
  )
}

export function Balao({ children, lado = 'esquerda' }: { children: React.ReactNode; lado?: 'esquerda' | 'direita' }) {
  return <div className={`balao balao-${lado}`}>{children}</div>
}
