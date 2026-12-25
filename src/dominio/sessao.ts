import { FASES, faseDe, nomeDaFase, numeroDoModulo, trilhaDe } from '../data/trilhas'
import { respostasDe } from '../data/lacunas'
import { REGRAS } from './config'
import { aplicarConquistas } from './conquistas'
import { diaLocal } from './datas'
import type { Correcao, EstadoPerfil, Marcacao, Sessao } from './estado'
import { itemDe, itensDaFase } from './itens'
import { faseConcluida, faseLiberada, moduloConcluido, montarRevisao } from './progresso'
import { registrarNaRevisao } from './revisao'
import { atualizarVidas, ganharVida, perderVida } from './vidas'

export const chaveDaFase = (id: number) => `fase-${id}`
export const CHAVE_REVISAO = 'revisao'

const marcacaoVazia = (id: string): Marcacao => {
  const i = itemDe(id)
  return i.tipo === 'lacuna' ? respostasDe(i.exercicio).map(() => null) : [null]
}

/** Respostas certas do item, na ordem das lacunas. Usada só na correção e depois dela. */
export const respostasCertas = (id: string): string[] => {
  const i = itemDe(id)
  return i.tipo === 'lacuna' ? respostasDe(i.exercicio) : [i.trilha.gabarito[i.questao.numero]]
}

/** Só a primeira conclusão de uma fase põe corações em jogo; treinos e revisões, não. */
export const usaVidas = (e: EstadoPerfil, s: Sessao) => e.config.vidasAtivas && s.modo === 'fase'
export const semVidas = (e: EstadoPerfil, agora: number) => e.config.vidasAtivas && atualizarVidas(e.vidas, agora).quantidade === 0

function novaSessao(e: EstadoPerfil, chave: string, modo: Sessao['modo'], fase: number | null, titulo: string, ids: string[], agora: number, bau: number | null = null): EstadoPerfil {
  if (!ids.length) return e
  const s: Sessao = {
    chave, modo, fase, titulo, semente: String(agora), total: ids.length, fila: ids, primeira: {}, resolvidos: [], errados: [],
    marcacao: marcacaoVazia(ids[0]), correcao: null, combo: 0, xp: 0, acertosParaVida: 0, vidasGanhas: 0, bau,
    conquistasAntes: Object.keys(e.conquistas), resumo: null,
  }
  return { ...e, sessoes: { ...e.sessoes, [chave]: s } }
}

/** Abre a fase ou retoma a sessão que ficou pela metade. */
export function iniciarFase(e: EstadoPerfil, id: number, agora: number, recomecar = false): EstadoPerfil {
  if (!faseLiberada(e, id)) return e
  const existente = e.sessoes[chaveDaFase(id)]
  if (existente && !existente.resumo && !recomecar) return e
  const modo = faseConcluida(e, id) ? 'treino' : 'fase'
  return novaSessao(e, chaveDaFase(id), modo, id, nomeDaFase(faseDe(id)), itensDaFase(id).map((i) => i.id), agora)
}

export function iniciarRevisao(e: EstadoPerfil, agora: number, ids?: string[], titulo = 'Revisão'): EstadoPerfil {
  return novaSessao(e, CHAVE_REVISAO, 'revisao', null, titulo, ids ?? montarRevisao(e, agora), agora)
}

/** Baú do módulo: revisão com itens do módulo; o bônus de XP só é pago uma vez. */
export function abrirBau(e: EstadoPerfil, modulo: number, agora: number): EstadoPerfil {
  if (!moduloConcluido(e, modulo)) return e
  const fracos = (id: string) => (e.respostas[id] ? 1 - e.respostas[id].acertos / e.respostas[id].tentativas : 0)
  const ids = FASES.filter((f) => f.modulo === modulo).flatMap((f) => itensDaFase(f.id).map((i) => i.id))
    .sort((a, b) => fracos(b) - fracos(a) || (e.respostas[a]?.em ?? 0) - (e.respostas[b]?.em ?? 0))
    .slice(0, REGRAS.tamanhoRevisao)
  return novaSessao(e, CHAVE_REVISAO, 'revisao', null, `Baú do módulo ${numeroDoModulo(modulo)} · ${trilhaDe(modulo).leiCurta}`, ids, agora, modulo)
}

const trocar = (e: EstadoPerfil, s: Sessao): EstadoPerfil => ({ ...e, sessoes: { ...e.sessoes, [s.chave]: s } })

export function marcar(e: EstadoPerfil, chave: string, marcacao: Marcacao): EstadoPerfil {
  const s = e.sessoes[chave]
  if (!s || s.correcao || s.resumo || marcacao.length !== s.marcacao.length) return e
  return trocar(e, { ...s, marcacao })
}

export function verificar(e: EstadoPerfil, chave: string, agora: number): EstadoPerfil {
  const s = e.sessoes[chave]
  if (!s || s.correcao || s.resumo || s.marcacao.includes(null)) return e
  const comVidas = usaVidas(e, s)
  if (comVidas && semVidas(e, agora)) return e

  const id = s.fila[0]
  const item = itemDe(id)
  const certas = respostasCertas(id)
  const marcadas = s.marcacao as string[]
  const detalhes = certas.map((c, i) => c === marcadas[i])
  const certo = detalhes.every(Boolean)
  const repeticao = id in s.primeira

  const combo = certo ? s.combo + 1 : 0
  const bonus = certo && combo % REGRAS.sequenciaParaBonus === 0 ? REGRAS.xpBonusSequencia : 0
  const base = !certo ? 0 : s.modo === 'fase' && !repeticao ? REGRAS.xpAcerto : REGRAS.xpRevisao
  const correcao: Correcao = { certo, detalhes, xp: base + bonus, bonus, perdeuVida: !certo && comVidas }

  let vidas = atualizarVidas(e.vidas, agora)
  if (correcao.perdeuVida) vidas = perderVida(vidas, agora)
  let acertosParaVida = s.acertosParaVida
  let vidasGanhas = s.vidasGanhas
  if (certo && s.modo === 'revisao' && vidas.quantidade < REGRAS.vidasMaximas && ++acertosParaVida === REGRAS.acertosRevisaoPorVida) {
    vidas = ganharVida(vidas, agora)
    acertosParaVida = 0
    vidasGanhas++
  }

  const palavras = { ...e.palavras }
  if (item.tipo === 'lacuna') {
    detalhes.forEach((ok, i) => {
      const chaveP = `${id}#${i}`
      const p = palavras[chaveP]
      if (ok) { if (p) palavras[chaveP] = { ...p, acertosSeguidos: p.acertosSeguidos + 1 }; return }
      palavras[chaveP] = {
        item: id, lacuna: i, artigo: item.artigos[0], correta: certas[i], erros: (p?.erros ?? 0) + 1, acertosSeguidos: 0, em: agora,
        marcadas: { ...p?.marcadas, [marcadas[i]]: (p?.marcadas[marcadas[i]] ?? 0) + 1 },
      }
    })
  }

  const cartao = registrarNaRevisao(e.revisao[id], id, certo, agora)
  const r = e.respostas[id]
  const hoje = diaLocal(agora)
  const novo: EstadoPerfil = {
    ...e, vidas, palavras,
    xp: e.xp + correcao.xp,
    diasDeEstudo: e.diasDeEstudo.includes(hoje) ? e.diasDeEstudo : [...e.diasDeEstudo, hoje],
    respostas: { ...e.respostas, [id]: { tentativas: (r?.tentativas ?? 0) + 1, acertos: (r?.acertos ?? 0) + (certo ? 1 : 0), ultimaCerta: certo, ultimaMarcacao: marcadas, em: agora } },
    revisao: cartao ? { ...e.revisao, [id]: cartao } : e.revisao,
    revisoesCertas: e.revisoesCertas + (certo && s.modo === 'revisao' ? 1 : 0),
    sessoes: {
      ...e.sessoes,
      [chave]: {
        ...s, correcao, combo, xp: s.xp + correcao.xp, acertosParaVida, vidasGanhas,
        primeira: repeticao ? s.primeira : { ...s.primeira, [id]: { certas: detalhes.filter(Boolean).length, total: detalhes.length } },
        errados: certo || s.errados.includes(id) ? s.errados : [...s.errados, id],
      },
    },
  }
  return aplicarConquistas(novo, agora)
}

/** Depois de ver o resultado. Lacuna errada volta ao fim da fila; questão errada vai para a Revisão. */
export function continuar(e: EstadoPerfil, chave: string, agora: number): EstadoPerfil {
  const s = e.sessoes[chave]
  if (!s?.correcao || s.resumo) return e
  const [id, ...resto] = s.fila
  const repetir = !s.correcao.certo && s.modo !== 'revisao' && itemDe(id).tipo === 'lacuna'
  const fila = repetir ? [...resto, id] : resto
  const seguinte: Sessao = { ...s, fila, correcao: null, resolvidos: repetir ? s.resolvidos : [...s.resolvidos, id], marcacao: fila.length ? marcacaoVazia(fila[0]) : [] }
  return fila.length ? trocar(e, seguinte) : encerrar(e, seguinte, agora)
}

/** Pular custa um coração e manda o item para o fim da fila, sem contar como erro. */
export function pular(e: EstadoPerfil, chave: string, agora: number): EstadoPerfil {
  const s = e.sessoes[chave]
  if (!s || s.correcao || s.resumo || s.fila.length < 2) return e
  const comVidas = usaVidas(e, s)
  if (comVidas && semVidas(e, agora)) return e
  const fila = [...s.fila.slice(1), s.fila[0]]
  return trocar({ ...e, vidas: comVidas ? perderVida(e.vidas, agora, REGRAS.custoPular) : e.vidas }, { ...s, fila, combo: 0, marcacao: marcacaoVazia(fila[0]) })
}

function encerrar(e: EstadoPerfil, s: Sessao, agora: number): EstadoPerfil {
  const notas = Object.values(s.primeira)
  // Para baixo: 100% só sem erro nenhum, e o mínimo nunca é atingido por arredondamento.
  const percentual = Math.floor((100 * notas.reduce((a, n) => a + n.certas, 0)) / notas.reduce((a, n) => a + n.total, 0))
  const aprovado = s.modo !== 'fase' || percentual >= e.config.percentualMinimo
  let extra = 0
  let novo = e
  const primeiraConclusao = s.modo === 'fase' && aprovado
  if (s.fase !== null) {
    const p = e.fases[s.fase]
    if (primeiraConclusao) extra += REGRAS.xpFaseConcluida + (percentual === 100 ? REGRAS.xpFasePerfeita : 0)
    novo = {
      ...novo,
      fases: {
        ...novo.fases,
        [s.fase]: {
          concluidaEm: p?.concluidaEm ?? (aprovado ? agora : null),
          melhorPercentual: Math.max(p?.melhorPercentual ?? 0, percentual),
          tentativas: (p?.tentativas ?? 0) + 1, ultimaEm: agora,
        },
      },
    }
  }
  if (s.bau !== null && !e.baus[s.bau]) {
    extra += REGRAS.xpBau
    novo = { ...novo, baus: { ...novo.baus, [s.bau]: agora } }
  }
  novo = aplicarConquistas({ ...novo, xp: novo.xp + extra }, agora)
  const resumo = {
    percentual, aprovado, primeiraConclusao, xp: s.xp + extra, erros: s.errados, vidasGanhas: s.vidasGanhas,
    conquistas: Object.keys(novo.conquistas).filter((c) => !s.conquistasAntes.includes(c)),
  }
  return trocar(novo, { ...s, resumo })
}

export function descartarSessao(e: EstadoPerfil, chave: string): EstadoPerfil {
  const { [chave]: _, ...sessoes } = e.sessoes
  return { ...e, sessoes }
}
