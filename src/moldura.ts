/**
 * "Site para computador" no celular: o navegador ignora o viewport da página e desenha tudo em uns 980 px,
 * o que deixa o app minúsculo. Nesse caso o app se abre dentro de um quadro com a largura real do aparelho,
 * ampliado até encher a tela. Dentro do quadro, medidas e media queries são as do celular.
 */
const MARCA = 'moldura'
export const naMoldura = new URLSearchParams(location.search).has(MARCA)

const raiz = document.documentElement
const encolhido = () => navigator.maxTouchPoints > 0 && matchMedia('(pointer: coarse)').matches
  && Math.min(screen.width, screen.height) < 600 && raiz.clientWidth > screen.width * 1.2

/** Devolve true quando o app vai rodar no quadro, e não nesta página. */
export function emoldurar(): boolean {
  if (naMoldura || !encolhido()) return false
  raiz.style.cssText = 'height:100%;overflow:hidden'
  document.body.style.cssText = 'height:100%;margin:0;overflow:hidden'
  const quadro = document.createElement('iframe')
  quadro.title = document.title
  quadro.allow = 'clipboard-read; clipboard-write'
  quadro.src = `./?${MARCA}${location.hash}`
  const ajustar = () => {
    const escala = Math.max(1, raiz.clientWidth / screen.width)
    quadro.style.cssText = `display:block;border:0;transform-origin:0 0;width:${raiz.clientWidth / escala}px;height:${raiz.clientHeight / escala}px;transform:scale(${escala})`
  }
  ajustar()
  addEventListener('resize', ajustar)
  // Guarda a tela atual no endereço de fora, para voltar a ela se o navegador recarregar a página.
  quadro.addEventListener('load', () => quadro.contentWindow?.addEventListener('hashchange', () => history.replaceState(null, '', quadro.contentWindow!.location.hash)))
  document.body.replaceChildren(quadro)
  return true
}
