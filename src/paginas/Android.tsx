import { APK } from '../data/apk'
import { dispensarConvite, ehAndroid, noApk } from '../estado/android'
import { useSincronizacao } from '../estado/sincronizacao'
import { irPara } from '../rotas'
import { Icone } from '../componentes/Icone'
import { Voltar } from '../componentes/Voltar'

const TAMANHO = `${Math.round(APK.bytes / 1000)} kB`

export function Android() {
  const nuvem = useSincronizacao()
  return (
    <div className="pagina">
      <Voltar para="/" /><h1>Aplicativo para Android</h1>
      <section className="secao cartao">
        {noApk ? <p>Você já está usando o aplicativo. O conteúdo se atualiza sozinho.</p> : <p>Abre pelo ícone, em tela cheia, sem a barra do navegador. O conteúdo se atualiza sozinho e funciona sem internet depois da primeira abertura.</p>}
        <a className="botao" href={`./${APK.arquivo}`} download="trilha-juizados.apk" onClick={dispensarConvite}><Icone nome="baixar" /> Baixar o APK</a>
        <p className="apagado">Versão {APK.versao} · {TAMANHO} · Android {APK.androidMinimo} ou mais recente</p>
        {!ehAndroid && <p className="apagado">Abra esta página no celular Android para instalar. O APK não funciona no iPhone.</p>}
      </section>
      <section className="secao cartao">
        <h2>Como instalar</h2>
        <ol className="passos">
          <li>Baixe o arquivo e toque em “Abrir” quando terminar.</li>
          <li>Se o Android pedir, permita que o navegador instale apps desconhecidos. O aviso aparece porque o app não vem da Play Store.</li>
          <li>Toque em “Instalar” e abra pelo ícone da coruja.</li>
        </ol>
      </section>
      <section className="secao cartao">
        <h2>E o meu progresso?</h2>
        <p>O aplicativo usa o navegador padrão do celular. Se você já estuda nesse mesmo navegador, o progresso aparece sem fazer nada.</p>
        {nuvem.ligada ? <p>Se você estuda em outro navegador, conecte o GitHub uma vez dentro do aplicativo e o progresso volta.</p>
          : <><p>Se você estuda em outro navegador, ligue antes o “Salvar no GitHub” e conecte de novo dentro do aplicativo.</p><button className="botao botao-discreto" onClick={() => irPara('/ajustes')}>Salvar no GitHub</button></>}
      </section>
    </div>
  )
}

/** Convite curto no topo da trilha, só para quem está no navegador de um Android. */
export function ConviteAndroid() {
  return (
    <div className="nuvem nuvem-alerta convite">
      <button onClick={() => irPara('/android')}><Icone nome="baixar" tamanho={17} /><span>App para Android</span><b>Baixar</b></button>
      <button className="convite-fechar" onClick={dispensarConvite} aria-label="Dispensar o convite"><Icone nome="fechar" tamanho={15} /></button>
    </div>
  )
}
