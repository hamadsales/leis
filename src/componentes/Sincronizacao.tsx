import { useState } from 'react'
import { FalhaNuvem, PAGINA_DO_TOKEN, type MotivoFalha } from '../estado/gist'
import { useBanco } from '../estado/loja'
import { desligar, ligar, sincronizar, useSincronizacao } from '../estado/sincronizacao'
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
      <p>Use o mesmo progresso no computador e no celular. Ele fica guardado na sua conta do GitHub, e você faz isto uma vez em cada aparelho:</p>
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
      <h2>Sincronizar aparelhos</h2>
      {!s.ligada ? <Ligar /> : (
        <>
          <p role="status" className="estado-nuvem">{s.andando ? 'Sincronizando…' : s.falha ? <span className="erro">{FALHAS[s.falha]}</span>
            : <><Icone nome="check" tamanho={16} /> Tudo sincronizado{s.ultima ? ` às ${new Date(s.ultima).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}` : ''}.</>}</p>
          <p className="apagado">O perfil <b>{nome}</b> está ligado à conta <b>{s.usuario}</b>. O app sincroniza sozinho ao abrir, ao fechar e enquanto você estuda.{s.perfil !== banco.ativo && ' O perfil em uso agora não é sincronizado.'}</p>
          <button className="botao" disabled={s.andando} onClick={() => void sincronizar()}>Sincronizar agora</button>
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
