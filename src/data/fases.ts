import type { Fase, FaseArtigo, FaseQuestoes } from './tipos'

const art = (id: number, modulo: number, artigo: number, titulo: string, rotulo = titulo): FaseArtigo => ({
  tipo: 'artigo', id, modulo, artigo, titulo, rotulo,
})
const quest = (id: number, modulo: number, titulo: string, rotulo: string, questoes: number[]): FaseQuestoes => ({
  tipo: 'questoes', id, modulo, titulo, rotulo, questoes,
})

export const FASES: Fase[] = [
  art(1, 1, 1, 'Disposições gerais'),
  art(2, 1, 2, 'Competência'),
  quest(3, 1, 'Competência e partes', 'Competência e partes', [
    5, 11, 12, 19, 20, 22, 24, 25, 28, 29, 30, 32, 36, 37, 39, 44, 46, 49, 58, 59, 60, 62, 63, 66, 67, 68,
  ]),

  art(4, 2, 3, 'Providências cautelares e antecipatórias', 'Providências cautelares'),
  art(5, 2, 4, 'Recursos'),
  art(6, 2, 5, 'Partes'),
  art(7, 2, 6, 'Citações e intimações'),
  art(8, 2, 7, 'Prazos processuais'),
  art(9, 2, 8, 'Atuação dos representantes judiciais', 'Representantes judiciais'),

  art(10, 3, 9, 'Documentação da entidade ré', 'Documentação da ré'),
  art(11, 3, 10, 'Exame técnico'),
  quest(12, 3, 'Procedimento, prazos e provas', 'Procedimento, prazos e provas', [1, 6, 10, 17, 23, 27, 33, 34, 48, 52, 56, 57]),

  art(13, 4, 11, 'Reexame necessário'),
  art(14, 4, 12, 'Obrigação de fazer, não fazer ou entregar coisa', 'Fazer, não fazer ou entregar'),
  art(15, 4, 13, 'Obrigação de pagar quantia certa', 'Pagar quantia certa'),
  quest(16, 4, 'Pagamento e cumprimento de sentença', 'Pagamento e cumprimento', [7, 16, 21, 41, 53, 61, 65]),

  art(17, 5, 14, 'Instalação dos Juizados'),
  art(18, 5, 15, 'Conciliadores e juízes leigos'),
  art(19, 5, 16, 'Atuação do conciliador'),
  art(20, 5, 17, 'Turmas Recursais'),

  art(21, 6, 18, 'Pedido de uniformização'),
  art(22, 6, 19, 'Procedimento perante o STJ'),
  quest(23, 6, 'Uniformização de interpretação de lei', 'Uniformização de lei', [2, 4, 9, 15, 54]),
  art(24, 6, 20, 'Regulamentação dos procedimentos', 'Regulamentação'),
  art(25, 6, 21, 'Recurso extraordinário'),

  art(26, 7, 22, 'Prazo de instalação'),
  art(27, 7, 23, 'Limitação temporária da competência', 'Limitação temporária'),
  art(28, 7, 24, 'Demandas não remetidas'),
  art(29, 7, 25, 'Suporte administrativo'),
  art(30, 7, 26, 'Aplicação aos Juizados Especiais Federais', 'Juizados Federais'),
  art(31, 7, 27, 'Aplicação subsidiária'),
  art(32, 7, 28, 'Vigência'),

  quest(33, 8, 'Revisão final da Lei nº 12.153/2009', 'Revisão final', [
    3, 8, 13, 14, 18, 26, 31, 35, 38, 40, 42, 43, 45, 47, 50, 51, 55, 64,
  ]),
]

export const ordinal = (n: number) => (n < 10 ? `${n}º` : `${n}`)

export const faseDe = (id: number): Fase => {
  const f = FASES.find((x) => x.id === id)
  if (!f) throw new Error(`Fase ${id} inexistente`)
  return f
}

export const nomeDaFase = (f: Fase) => (f.tipo === 'artigo' ? `Art. ${ordinal(f.artigo)} — ${f.titulo}` : `Questões — ${f.titulo}`)

/** Intervalo de artigos do módulo, calculado a partir das fases cadastradas. */
export function intervaloDeArtigos(modulo: number): string {
  const arts = FASES.flatMap((f) => (f.modulo === modulo && f.tipo === 'artigo' ? [f.artigo] : []))
  if (!arts.length) return 'Art.\u00a01º\u00a0a\u00a028'
  const [a, b] = [Math.min(...arts), Math.max(...arts)]
  return b - a === 1 ? `Art.\u00a0${ordinal(a)}\u00a0e\u00a0${ordinal(b)}` : `Art.\u00a0${ordinal(a)}\u00a0a\u00a0${ordinal(b)}`
}
