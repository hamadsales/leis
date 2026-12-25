import { useState } from 'react'
import { REGRAS } from '../dominio/config'
import type { Configuracoes } from '../dominio/estado'
import { lerPerfil } from '../estado/armazenamento'
import { agir, armazenamentoOk, criarPerfil, importarPerfil, perfilAtual, removerPerfil, trocarPerfil, useBanco, usePerfil, zerarProgresso } from '../estado/loja'
import { diaLocal } from '../dominio/datas'
import { irPara } from '../rotas'
import { Avatar, AVATARES } from '../componentes/Avatar'
import { Icone } from '../componentes/Icone'
import { Janela } from '../componentes/Janela'
import { useInstalacao } from '../pwa'
import { Sincronizacao } from '../componentes/Sincronizacao'
import { noApk } from '../estado/android'
import { mudarTamanhoTexto, TAMANHOS, useTamanhoTexto } from '../estado/texto'
import { useSincronizacao } from '../estado/sincronizacao'
import { Voltar } from '../componentes/Voltar'

function Chave({ rotulo, ajuda, campo }: { rotulo: string; ajuda: string; campo: 'vidasAtivas' | 'sons' | 'animacoes' }) {
  const p = usePerfil()
  return (
    <label className="chave"><span><b>{rotulo}</b><small>{ajuda}</small></span>
      <input type="checkbox" role="switch" checked={p.config[campo]} onChange={(ev) => mudar({ [campo]: ev.target.checked })} />
    </label>
  )
}
const mudar = (c: Partial<Configuracoes>) => agir((e) => ({ ...e, config: { ...e.config, ...c } }))

function baixarCopia() {
  const p = perfilAtual()
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([JSON.stringify(p)], { type: 'application/json' }))
  a.download = `leis-${diaLocal(Date.now())}.json`
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 10_000)
}

type Confirmacao = { tipo: 'zerar' } | { tipo: 'remover'; id: string; nome: string } | { tipo: 'importar'; perfil: NonNullable<ReturnType<typeof lerPerfil>> }

export function Ajustes() {
  const p = usePerfil()
  const banco = useBanco()
  const instalacao = useInstalacao()
  const nuvem = useSincronizacao()
  const texto = useTamanhoTexto()
  const [confirmar, pedir] = useState<Confirmacao | null>(null)
  const [mensagem, avisar] = useState('')
  const [novo, definirNovo] = useState('')
  const perfis = Object.values(banco.perfis)

  const importar = async (f: File) => {
    try {
      const lido = lerPerfil(JSON.parse(await f.text()), Date.now())
      if (!lido) throw new Error()
      if (banco.perfis[lido.id]) pedir({ tipo: 'importar', perfil: lido })
      else { importarPerfil(lido); avisar(`Perfil ${lido.nome} importado.`) }
    } catch { avisar('Esse arquivo não é uma cópia de progresso deste app.') }
  }
  const executar = () => {
    if (confirmar?.tipo === 'zerar') { zerarProgresso(); avisar('Progresso zerado.') }
    if (confirmar?.tipo === 'remover') { removerPerfil(confirmar.id); avisar(`Perfil ${confirmar.nome} removido.`) }
    if (confirmar?.tipo === 'importar') { importarPerfil(confirmar.perfil); avisar(`Perfil ${confirmar.perfil.nome} atualizado com a cópia.`) }
    pedir(null)
  }

  return (
    <div className="pagina">
      <Voltar para="/perfil" /><h1>Ajustes</h1>
      <p role="status" className={mensagem ? 'aviso-local' : ''}>{mensagem}</p>
      <Sincronizacao />

      <section className="secao cartao">
        <h2>Tela</h2>
        <label className="chave"><span><b>Tamanho do texto</b><small>Vale para este aparelho. Nos exercícios, o botão AA também muda.</small></span>
          <select value={texto} onChange={(ev) => mudarTamanhoTexto(Number(ev.target.value))}>{TAMANHOS.map((t, i) => <option key={t.nome} value={i}>{t.nome}</option>)}</select>
        </label>
      </section>

      <section className="secao cartao">
        <h2>Jogo</h2>
        <Chave campo="vidasAtivas" rotulo="Corações" ajuda="Errar ou pular em fase nova custa um coração." />
        <label className="chave"><span><b>Mínimo para concluir uma fase</b><small>Acertos na primeira tentativa.</small></span>
          <select value={p.config.percentualMinimo} onChange={(ev) => mudar({ percentualMinimo: Number(ev.target.value) })}>{REGRAS.opcoesPercentual.map((o) => <option key={o} value={o}>{o}%</option>)}</select>
        </label>
        <Chave campo="sons" rotulo="Sons" ajuda="Toques curtos ao acertar, errar e concluir." />
        <Chave campo="animacoes" rotulo="Animações" ajuda="Desligue para uma tela mais calma." />
      </section>

      <section className="secao cartao">
        <h2>Perfis neste aparelho</h2>
        <ul className="lista">
          {perfis.map((x) => (
            <li key={x.id} className="linha">
              <Avatar valor={x.avatar} tamanho={36} /><span className="linha-corpo"><b>{x.nome}</b>{x.id === p.id && <small>em uso</small>}</span>
              {x.id !== p.id && <><button className="botao-mini" onClick={() => trocarPerfil(x.id)}>Usar</button><button className="botao-mini perigo" onClick={() => pedir({ tipo: 'remover', id: x.id, nome: x.nome })}>Remover</button></>}
            </li>
          ))}
        </ul>
        <form className="novo-perfil" onSubmit={(ev) => { ev.preventDefault(); if (!novo.trim()) return; criarPerfil(novo.trim(), AVATARES[perfis.length % AVATARES.length]); definirNovo(''); avisar('Perfil criado e em uso.') }}>
          <input value={novo} maxLength={30} placeholder="Nome do novo perfil" aria-label="Nome do novo perfil" onChange={(ev) => definirNovo(ev.target.value)} /><button className="botao-mini" disabled={!novo.trim()}>Criar</button>
        </form>
      </section>

      <section className="secao cartao">
        <h2>Seus dados</h2>
        {!armazenamentoOk() && <p className="erro" role="alert">O navegador recusou a gravação. Seu progresso pode se perder ao fechar. Saia do modo anônimo ou libere espaço.</p>}
        <p>{nuvem.ligada ? 'Seu progresso está neste navegador e na sua conta do GitHub. A cópia em arquivo é uma garantia a mais.' : 'Enquanto você não ligar “Salvar no GitHub”, o progresso fica só neste navegador, e limpar os dados do site apaga tudo.'}</p>
        <button className="botao" onClick={baixarCopia}>Baixar cópia do progresso</button>
        <label className="botao botao-discreto">Importar cópia<input type="file" accept="application/json,.json" className="escondido" onChange={(ev) => { const f = ev.target.files?.[0]; ev.target.value = ''; if (f) void importar(f) }} /></label>
        <button className="botao botao-perigo" onClick={() => pedir({ tipo: 'zerar' })}>Zerar progresso deste perfil</button>
      </section>

      <section className="secao cartao">
        <h2>Instalar no aparelho</h2>
        {instalacao.instalado ? <p>O app já está instalado.</p> : instalacao.instalar ? <button className="botao" onClick={instalacao.instalar}>Instalar aplicativo</button>
          : <p>No iPhone, abra no Safari, toque em Compartilhar e em “Adicionar à Tela de Início”. No Android, abra o menu do Chrome e toque em “Instalar app”. A instalação exige que o app esteja publicado em um endereço https.</p>}
        {!noApk && <button className="botao botao-discreto" onClick={() => irPara('/android')}><Icone nome="baixar" /> Aplicativo para Android</button>}
      </section>

      <button className="botao botao-discreto" onClick={() => irPara('/registro')}>Fontes e correções do conteúdo</button>

      {confirmar && (
        <Janela titulo={confirmar.tipo === 'zerar' ? 'Zerar o progresso?' : confirmar.tipo === 'remover' ? `Remover ${confirmar.nome}?` : 'Substituir o progresso?'} aoFechar={() => pedir(null)}>
          <p>{confirmar.tipo === 'importar' ? `Já existe um perfil ${confirmar.perfil.nome} aqui. A cópia vai substituir o progresso atual dele.` : 'XP, fases, conquistas e histórico de erros serão apagados. Não dá para desfazer sem uma cópia baixada antes.'}{nuvem.perfil === (confirmar.tipo === 'zerar' ? p.id : confirmar.tipo === 'remover' ? confirmar.id : confirmar.perfil.id) && (confirmar.tipo === 'remover' ? ' Este aparelho deixa de salvar no GitHub; o que já está lá continua.' : ' Isso vale também no GitHub e nos outros aparelhos conectados.')}</p>
          <button className="botao botao-perigo" onClick={executar}>{confirmar.tipo === 'importar' ? 'Substituir' : 'Apagar'}</button>
          <button className="botao botao-discreto" onClick={() => pedir(null)}>Cancelar</button>
        </Janela>
      )}
    </div>
  )
}
