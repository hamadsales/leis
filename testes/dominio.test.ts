import { beforeEach, describe, expect, it } from 'vitest'
import { FASES, TRILHAS } from '../src/data/trilhas'
import { REGRAS } from '../src/dominio/config'
import { DIA, MINUTO, diaLocal, sequenciaDeDias } from '../src/dominio/datas'
import { embaralhar } from '../src/dominio/embaralhar'
import { novoPerfil, type EstadoPerfil } from '../src/dominio/estado'
import { itensDaFase, itemDe, ITENS } from '../src/dominio/itens'
import { cartoesVencidos, dificuldades, estatisticas, faseConcluida, fasesParaRever, montarRevisao, percentualGeral, situacaoDaFase } from '../src/dominio/progresso'
import { registrarNaRevisao } from '../src/dominio/revisao'
import * as S from '../src/dominio/sessao'
import { atualizarVidas, perderVida } from '../src/dominio/vidas'
import { bancoInicial, carregar, CHAVE, lerPerfil, salvar } from '../src/estado/armazenamento'
import { RANKING } from '../src/estado/ranking'

const T0 = new Date(2026, 11, 25, 10).getTime()
let e: EstadoPerfil
let t = T0
beforeEach(() => { e = novoPerfil('p', 'Teste', 'coruja', T0); t = T0 })

const errada = (id: string) => {
  const c = S.respostasCertas(id)
  const i = itemDe(id)
  if (i.tipo === 'questao') return [i.questao.alternativas.find((a) => a.letra !== c[0])!.letra]
  return [i.exercicio.distratores[0], ...c.slice(1)]
}
const responder = (chave: string, certo: boolean) => {
  const id = e.sessoes[chave].fila[0]
  e = S.marcar(e, chave, certo ? S.respostasCertas(id) : errada(id))
  e = S.verificar(e, chave, t)
}
const avancar = (chave: string) => { e = S.continuar(e, chave, t) }
const jogar = (fase: number, erros = 0) => {
  const k = S.chaveDaFase(fase)
  e = S.iniciarFase(e, fase, t)
  for (let n = 0; !e.sessoes[k].resumo; n++) { responder(k, n >= erros); avancar(k) }
  return e.sessoes[k].resumo!
}

describe('vidas', () => {
  it('recarregam pelo relógio e param no máximo', () => {
    let v = perderVida({ quantidade: 5, recargaDesde: null }, T0, 2)
    expect(v).toEqual({ quantidade: 3, recargaDesde: T0 })
    v = atualizarVidas(v, T0 + 31 * MINUTO)
    expect(v).toEqual({ quantidade: 4, recargaDesde: T0 + 30 * MINUTO })
    expect(atualizarVidas(v, T0 + DIA)).toEqual({ quantidade: 5, recargaDesde: null })
  })
  it('não mudam ao recarregar a página nem com relógio atrasado', () => {
    const v = perderVida({ quantidade: 5, recargaDesde: null }, T0)
    expect(atualizarVidas(v, T0 + MINUTO)).toEqual(v)
    expect(atualizarVidas(v, T0 - DIA).quantidade).toBe(4)
  })
})

describe('chamas', () => {
  it('contam dias seguidos do calendário', () => {
    const d = (n: number) => diaLocal(T0 - n * DIA)
    expect(sequenciaDeDias([d(0), d(1), d(2), d(4)], T0)).toBe(3)
    expect(sequenciaDeDias([d(1), d(2)], T0)).toBe(2)
    expect(sequenciaDeDias([d(2)], T0)).toBe(0)
  })
  it('várias sessões no mesmo dia valem um dia', () => { jogar(1); t += 60 * MINUTO; jogar(2); expect(e.diasDeEstudo).toHaveLength(1) })
})

describe('repetição espaçada', () => {
  it('aumenta o intervalo com acertos e reduz com erro', () => {
    let c = registrarNaRevisao(undefined, 'x', false, T0)!
    const dias: number[] = []
    for (let i = 0; i < 4; i++) { const em = c.venceEm; c = registrarNaRevisao(c, 'x', true, em)!; dias.push((c.venceEm - em) / DIA) }
    expect(dias).toEqual([1, 3, 7, 14])
    const em = c.venceEm
    c = registrarNaRevisao(c, 'x', false, em)!
    expect([(c.venceEm - em) / DIA, c.acertosSeguidos]).toEqual([3, 0])
  })
  it('acerto antes da hora não alonga o intervalo; acerto sem erro anterior não cria cartão', () => {
    const c = registrarNaRevisao(registrarNaRevisao(undefined, 'x', false, T0), 'x', true, T0)!
    expect(registrarNaRevisao(c, 'x', true, T0 + MINUTO)!.venceEm).toBe(c.venceEm)
    expect(registrarNaRevisao(undefined, 'x', true, T0)).toBeUndefined()
  })
})

describe('sessão', () => {
  it('fase perfeita dá XP, conclui e libera a próxima', () => {
    expect([situacaoDaFase(e, 1), situacaoDaFase(e, 2)]).toEqual(['atual', 'bloqueada'])
    const r = jogar(1)
    expect(r).toMatchObject({ percentual: 100, aprovado: true })
    expect(e.xp).toBe(5 * REGRAS.xpAcerto + REGRAS.xpBonusSequencia + REGRAS.xpFaseConcluida + REGRAS.xpFasePerfeita)
    expect([situacaoDaFase(e, 1), situacaoDaFase(e, 2), situacaoDaFase(e, 3)]).toEqual(['concluida', 'atual', 'bloqueada'])
    expect(r.conquistas).toContain('artigos-1')
  })
  it('fase bloqueada não abre', () => expect(S.iniciarFase(e, 2, t)).toBe(e))
  it('erro tira um coração, volta na fila e entra na revisão com a palavra errada', () => {
    e = S.iniciarFase(e, 1, t)
    const id = e.sessoes['fase-1'].fila[0]
    responder('fase-1', false)
    expect(e.vidas.quantidade).toBe(4)
    expect(e.revisao[id].erros).toBe(1)
    expect(Object.values(e.palavras)[0]).toMatchObject({ item: id, correta: 'justiça comum', marcadas: { 'justiça federal': 1 } })
    avancar('fase-1')
    expect(e.sessoes['fase-1'].fila.at(-1)).toBe(id)
  })
  it('não verifica com lacuna vazia nem corrige duas vezes', () => {
    e = S.iniciarFase(e, 1, t)
    expect(S.verificar(e, 'fase-1', t)).toBe(e)
    responder('fase-1', true)
    expect(S.verificar(e, 'fase-1', t)).toBe(e)
  })
  it('abaixo do mínimo não conclui; o mínimo é configurável', () => {
    e = { ...e, config: { ...e.config, percentualMinimo: 100 } }
    expect(jogar(1, 1).aprovado).toBe(false)
    expect(faseConcluida(e, 1)).toBe(false)
    e = { ...e, config: { ...e.config, percentualMinimo: 60 } }
    expect(jogar(1, 1).aprovado).toBe(true)
  })
  it('sem corações trava a fase e a revisão devolve um coração', () => {
    e = S.iniciarFase(e, 1, t)
    for (let i = 0; i < 5; i++) { responder('fase-1', false); avancar('fase-1') }
    expect(S.semVidas(e, t)).toBe(true)
    const parado = S.marcar(e, 'fase-1', S.respostasCertas(e.sessoes['fase-1'].fila[0]))
    expect(S.verificar(parado, 'fase-1', t)).toBe(parado)
    e = S.iniciarRevisao(e, t)
    for (let i = 0; i < 5; i++) { responder('revisao', true); avancar('revisao') }
    expect(e.vidas.quantidade).toBe(1)
    expect(e.sessoes['fase-1']).toBeDefined()
  })
  it('pular custa um coração, não conta erro e leva ao fim da fila', () => {
    e = S.iniciarFase(e, 1, t)
    const id = e.sessoes['fase-1'].fila[0]
    e = S.pular(e, 'fase-1', t)
    expect([e.vidas.quantidade, e.sessoes['fase-1'].fila.at(-1), Object.keys(e.revisao).length]).toEqual([4, id, 0])
  })
  it('com vidas desligadas nada é cobrado', () => {
    e = S.iniciarFase({ ...e, config: { ...e.config, vidasAtivas: false } }, 1, t)
    responder('fase-1', false); avancar('fase-1'); e = S.pular(e, 'fase-1', t)
    expect(e.vidas.quantidade).toBe(5)
  })
  it('refazer fase concluída é treino: sem custo e sem bônus repetido', () => {
    jogar(1); const xp = e.xp
    expect(jogar(1).primeiraConclusao).toBe(false)
    expect(e.xp - xp).toBe(5 * REGRAS.xpRevisao + REGRAS.xpBonusSequencia)
  })
  it('baú só abre com o módulo concluído e paga uma vez', () => {
    expect(S.abrirBau(e, 1, t)).toBe(e)
    jogar(1); jogar(2); jogar(3)
    for (const pago of [REGRAS.xpBau, 0]) {
      e = S.abrirBau(e, 1, t)
      let soma = 0
      while (!e.sessoes.revisao.resumo) { responder('revisao', true); soma += e.sessoes.revisao.correcao!.xp; avancar('revisao') }
      expect(e.sessoes.revisao.resumo!.xp - soma).toBe(pago)
    }
  })
  it('percorre as cinco trilhas inteiras, uma sem depender da outra', () => {
    const [a, b] = TRILHAS
    for (const f of b.fases) expect(jogar(f.id).aprovado, `fase ${f.id}`).toBe(true)
    expect([percentualGeral(e, a), percentualGeral(e, b)]).toEqual([0, 100])
    expect(estatisticas(e, b)).toMatchObject({ questoesCertas: 70, questoesErradas: 0, aproveitamento: 100 })
    for (const c of ['9099-recorte-completo', 'modulo-120', '9099-questoes-70', '9099-artigos-44', 'perfeitas-10']) expect(e.conquistas[c], c).toBeTruthy()
    for (const c of ['lei-completa', 'questoes-68', 'artigos-28', 'modulo-1']) expect(e.conquistas[c], c).toBeFalsy()
    for (const f of a.fases) expect(jogar(f.id).aprovado, `fase ${f.id}`).toBe(true)
    for (const t of TRILHAS.slice(2)) {
      expect(percentualGeral(e, t)).toBe(0)
      for (const f of t.fases) expect(jogar(f.id).aprovado, `fase ${f.id}`).toBe(true)
      expect(estatisticas(e, t)).toMatchObject({ questoesCertas: t.questoes.length, questoesErradas: 0, aproveitamento: 100 })
      for (const c of [`${t.id}-completa`, `${t.id}-questoes-${t.questoes.length}`, `${t.id}-artigos-${t.texto.length}`, `modulo-${t.modulos.at(-1)!.id}`]) expect(e.conquistas[c], c).toBeTruthy()
    }
    expect(percentualGeral(e)).toBe(100)
    expect(Object.keys(e.respostas)).toHaveLength(ITENS.size)
    expect(estatisticas(e, a)).toMatchObject({ questoesCertas: 68, questoesErradas: 0, aproveitamento: 100 })
    for (const c of ['lei-completa', 'modulo-8', 'questoes-68', 'artigos-28']) expect(e.conquistas[c], c).toBeTruthy()
  })
  it('a segunda trilha abre na primeira fase dela e bloqueia as demais', () => {
    expect([143, 144].map((f) => situacaoDaFase(e, f))).toEqual(['atual', 'bloqueada'])
    jogar(143)
    expect([2, 144, 145].map((f) => situacaoDaFase(e, f))).toEqual(['bloqueada', 'atual', 'bloqueada'])
    expect(S.abrirBau(e, 110, t)).toBe(e)
  })
})

describe('listas de revisão', () => {
  it('priorizam o maior índice de erro e preveem fases antigas', () => {
    jogar(1, 1); jogar(2, 1)
    expect(cartoesVencidos(e, t + 2 * DIA).length).toBeGreaterThan(0)
    expect(dificuldades(e)[0].taxa).toBeGreaterThanOrEqual(dificuldades(e).at(-1)!.taxa)
    expect(fasesParaRever(e, t + 15 * DIA).map((f) => f.fase).sort()).toEqual([1, 2])
    expect(new Set(montarRevisao(e, t)).size).toBe(REGRAS.tamanhoRevisao)
  })
})

describe('embaralhar', () => {
  it('é estável para a mesma semente e varia a posição da resposta', () => {
    expect(embaralhar([1, 2, 3, 4, 5], 's')).toEqual(embaralhar([1, 2, 3, 4, 5], 's'))
    const pos = new Set(Array.from({ length: 60 }, (_, i) => embaralhar(['certa', 'b', 'c', 'd', 'e'], `s${i}`).indexOf('certa')))
    expect(pos.size).toBe(5)
  })
})

describe('armazenamento', () => {
  const memoria = () => { const m = new Map<string, string>(); return { m, getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) } }
  it('devolve o mesmo estado e se recupera de registro corrompido', () => {
    jogar(1)
    const a = memoria()
    const b = { ...bancoInicial(t), ativo: 'p', perfis: { p: e } }
    salvar(a, b)
    expect(carregar(a, t)).toEqual(b)
    a.m.set(CHAVE, '{quebrado')
    expect(carregar(a, t)).toEqual(b)
  })
  it('recusa arquivo de importação inválido', () => {
    expect(lerPerfil({ versao: 1, id: 'x' }, t)).toBeNull()
    expect(lerPerfil({ ...e, fases: [] }, t)).toBeNull()
    expect(lerPerfil(JSON.parse(JSON.stringify(e)), t)).toEqual(e)
  })
  it('reconhece o que foi concluído na primeira divisão da Lei nº 9.099/1995', () => {
    const feita = (melhorPercentual: number) => ({ concluidaEm: t, melhorPercentual, tentativas: 1, ultimaEm: t })
    const sessao = (fase: number, fila: string[]) => ({ ...S.iniciarFase(e, 1, t).sessoes['fase-1'], chave: `fase-${fase}`, fase, fila })
    const antigo = {
      ...e, fases: { 1: feita(100), 101: feita(100), 102: feita(100), 103: feita(100), 104: feita(90), 118: feita(80) },
      sessoes: { 'fase-111': sessao(111, ['9099-q21']), 'fase-112': sessao(112, ['9099-a69-l1']), revisao: { ...sessao(0, ['9099-q59']), fase: null } },
    }
    const novo = lerPerfil(JSON.parse(JSON.stringify(antigo)), t)!
    expect([161, 162, 163].map((f) => novo.fases[f]?.melhorPercentual)).toEqual([90, 90, 90])
    expect([143, 164, 165, 166].some((f) => faseConcluida(novo, f))).toBe(false)
    expect([101, 118].every((f) => faseConcluida(novo, f)) && novo.conquistas['modulo-113']).toBeTruthy()
    expect(Object.keys(novo.sessoes)).toEqual(['fase-112'])
    expect(situacaoDaFase(novo, 143)).toBe('atual')
    expect(lerPerfil(novo, t)).toEqual(novo)
  })
  it('ranking ordena só perfis reais do aparelho', () => {
    const b = { versao: 1 as const, ativo: 'a', perfis: { a: { ...e, id: 'a', xp: 5 }, b: { ...e, id: 'b', xp: 9 } } }
    expect(RANKING.listar(b, t).map((l) => [l.id, l.voce])).toEqual([['b', false], ['a', true]])
  })
})

it('toda fase tem itens', () => { for (const f of FASES) expect(itensDaFase(f.id).length).toBeGreaterThan(0) })
