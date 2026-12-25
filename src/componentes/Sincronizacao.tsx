import { useState } from 'react'
import { FalhaNuvem, PAGINA_DO_TOKEN, type MotivoFalha } from '../estado/gist'
import { useBanco } from '../estado/loja'
import { desligar, ligar, sincronizar, useSincronizacao } from '../estado/sincronizacao'
import { irPara } from '../rotas'
import { Icone } from './Icone'
import { Janela } from './Janela'

const FALHAS: Record<MotivoFalha, string> = {
  rede: 'Sem conexão com o GitHub agora. O app tenta de novo sozinho.',
  token: 'O GitHub não aceitou o token. Ele pode ter vencido ou sido copiado pela metade.',
  permissao: 'O token não tem a permissão “gist”. Crie outro pelo botão, sem desmarcar essa opção.',
  limite: 'O GitHub pediu uma pausa. O app tenta de novo em alguns minutos.',
  dados: 'O progresso guardado no GitHub não pôde ser lido. Nada foi alterado. Atualize o app e tente de novo.',
  outro: 'O GitHub respondeu com um erro. O app tenta de novo sozinho.',
}

/** Diz, em uma linha, se o progresso já está guardado no GitHub. */
export function EstadoNuvem() {
  const s = useSincronizacao()
  const banco = useBanco()
  const fora = s.ligada && s.perfil !== banco.ativo
  const parado = s.falha === 'token' || s.falha === 'permissao' || s.falha === 'dados'
  if (!s.ligada || fora || parado) return (
    <button className="nuvem nuvem-alerta" onClick={() => irPara('/ajustes')}>
      <Icone nome="aviso" tamanho={17} />
      <span>{fora ? 'Este perfil não é salvo no GitHub' : parado ? 'O progresso parou de ser salvo no GitHub' : 'Progresso salvo só neste aparelho'}</span>
      <b>{fora ? 'Ver' : parado ? 'Resolver' : 'Salvar no GitHub'}</b>
    </button>
  )
  return (
    <p className="nuvem" role="status"><Icone nome="nuvem" tamanho={17} />
      <span>{s.falha ? 'Salvo no aparelho. Vai para o GitHub assim que der.' : s.pendente ? 'Salvando no GitHub…' : 'Progresso salvo no GitHub'}</span></p>
  )
}

function Ligar() {
  const [token, definir] = useState('')
  const [ocupado, ocupar] = useState(false)
  const [erro, avisar] = useState('')
  const enviar = async (ev: React.FormEvent) => {
    ev.preventDefault()
    ocupar(true)
    avisar('')
    try { await ligar(token.trim()) } catch (e) { avisar(FALHAS[e instanceof FalhaNuvem ? e.motivo : 'outro']); ocupar(false) }
  }
  return (
    <>
      <p>Cada resposta passa a ser gravada na sua conta do GitHub. Se você trocar de aparelho ou limpar o navegador, é só conectar de novo e o progresso volta. Faça isto uma vez em cada aparelho:</p>
      <ol className="passos">
        <li><span>Crie um token no GitHub. A permissão “gist” já vem marcada; escolha a validade e toque em “Generate token”.</span>
          <a className="botao botao-discreto" href={PAGINA_DO_TOKEN} target="_blank" rel="noreferrer">Criar token no GitHub</a></li>
        <li><span>Copie o token e cole aqui.</span>
          <form className="novo-perfil" onSubmit={(ev) => void enviar(ev)}>
            <input type="password" value={token} placeholder="ghp_…" aria-label="Token do GitHub" autoComplete="off" autoCapitalize="none" spellCheck={false} onChange={(ev) => definir(ev.target.value)} />
            <button className="botao-mini" disabled={!token.trim() || ocupado}>{ocupado ? 'Conectando…' : 'Conectar'}</button>
          </form></li>
      </ol>
      {erro && <p className="erro" role="alert">{erro}</p>}
      <p className="nota-fonte">O token fica só neste navegador e dá acesso apenas aos seus gists, não aos repositórios. O progresso vai para um gist secreto: não aparece no seu perfil, mas quem tiver o endereço dele consegue ver seu nome no app e seu progresso. A foto não é enviada.</p>
    </>
  )
}

export function Sincronizacao() {
  const s = useSincronizacao()
  const banco = useBanco()
  const [saindo, sair] = useState(false)
  const nome = s.perfil ? banco.perfis[s.perfil]?.nome : undefined
  return (
    <section className="secao cartao" id="sincronizacao">
      <h2>Salvar no GitHub</h2>
      {!s.ligada ? <Ligar /> : (
        <>
          <p role="status" className="estado-nuvem">{s.andando ? 'Salvando…' : s.falha ? <span className="erro">{FALHAS[s.falha]}</span>
            : <><Icone nome="check" tamanho={16} /> {s.pendente ? 'Há mudanças a enviar. Último envio' : 'Tudo salvo no GitHub'}{s.ultima ? ` às ${new Date(s.ultima).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}` : ''}.</>}</p>
          <p className="apagado">O perfil <b>{nome}</b> está ligado à conta <b>{s.usuario}</b>. O app salva sozinho, segundos depois de cada resposta, e traz o que você fez nos outros aparelhos.{s.perfil !== banco.ativo && ' O perfil em uso agora não é salvo lá.'}</p>
          <button className="botao" disabled={s.andando} onClick={() => void sincronizar()}>Salvar agora</button>
          <button className="botao botao-discreto" onClick={() => sair(true)}>{s.falha === 'token' || s.falha === 'permissao' ? 'Trocar o token' : 'Desconectar este aparelho'}</button>
        </>
      )}
      {saindo && (
        <Janela titulo="Desconectar este aparelho?" aoFechar={() => sair(false)}>
          <p>O token é apagado daqui. Seu progresso continua neste aparelho e no GitHub, e você pode conectar de novo quando quiser.</p>
          <button className="botao" onClick={() => { desligar(); sair(false) }}>Desconectar</button>
          <button className="botao botao-discreto" onClick={() => sair(false)}>Cancelar</button>
        </Janela>
      )}
    </section>
  )
}
