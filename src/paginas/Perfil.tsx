import { useState } from 'react'
import { FASES, TRILHAS } from '../data/trilhas'
import { CONQUISTAS, GRUPOS_DE_CONQUISTAS } from '../dominio/conquistas'
import { sequenciaDeDias } from '../dominio/datas'
import { estatisticas, fasesConcluidas, percentualGeral } from '../dominio/progresso'
import { agir, usePerfil } from '../estado/loja'
import { irPara } from '../rotas'
import { Avatar, AVATARES } from '../componentes/Avatar'
import { Barra } from '../componentes/Barra'
import { Icone } from '../componentes/Icone'
import { numero } from '../componentes/Indicadores'
import { Janela } from '../componentes/Janela'
import { EstadoNuvem } from '../componentes/Sincronizacao'

/** Recorta ao centro e reduz a foto, para caber no armazenamento do navegador. */
async function reduzirFoto(arquivo: File): Promise<string> {
  const img = await createImageBitmap(arquivo)
  const lado = Math.min(img.width, img.height)
  const c = document.createElement('canvas')
  c.width = c.height = 192
  c.getContext('2d')!.drawImage(img, (img.width - lado) / 2, (img.height - lado) / 2, lado, lado, 0, 0, 192, 192)
  return c.toDataURL('image/jpeg', 0.85)
}

function EditarPerfil({ aoFechar }: { aoFechar: () => void }) {
  const p = usePerfil()
  const [nome, definirNome] = useState(p.nome)
  const [avatar, definirAvatar] = useState(p.avatar)
  const [erro, avisar] = useState('')
  const salvar = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!nome.trim()) return avisar('Escreva um nome.')
    agir((e) => ({ ...e, nome: nome.trim(), avatar }))
    aoFechar()
  }
  return (
    <Janela titulo="Editar perfil" aoFechar={aoFechar}>
      <form onSubmit={salvar} className="formulario">
        <label>Nome<input value={nome} maxLength={30} onChange={(ev) => definirNome(ev.target.value)} autoComplete="off" /></label>
        <fieldset><legend>Avatar</legend>
          <div className="avatares">
            {AVATARES.map((a) => <button type="button" key={a} aria-label={a === 'coruja' ? 'Coruja' : a} aria-pressed={avatar === a} onClick={() => definirAvatar(a)}><Avatar valor={a} tamanho={52} /></button>)}
            {avatar.startsWith('data:') && <button type="button" aria-label="Sua foto" aria-pressed="true"><Avatar valor={avatar} tamanho={52} /></button>}
          </div>
        </fieldset>
        <label className="botao botao-discreto">Usar uma foto
          <input type="file" accept="image/*" className="escondido" onChange={(ev) => {
            const f = ev.target.files?.[0]
            if (f) reduzirFoto(f).then((d) => { definirAvatar(d); avisar('') }, () => avisar('Não consegui abrir essa imagem. Tente JPG ou PNG.'))
          }} />
        </label>
        <p className="nota-fonte">A foto fica só neste aparelho.</p>
        {erro && <p role="alert" className="erro">{erro}</p>}
        <button className="botao">Salvar</button>
      </form>
    </Janela>
  )
}

export function Perfil() {
  const p = usePerfil()
  const [editando, editar] = useState(false)
  const s = estatisticas(p)
  const ganhas = CONQUISTAS.filter((c) => p.conquistas[c.id]).length
  const dados: [string, string][] = [
    ['XP total', numero(p.xp)],
    ['Dias seguidos', String(sequenciaDeDias(p.diasDeEstudo, Date.now()))],
    ['Fases concluídas', `${fasesConcluidas(p)}/${FASES.length}`],
    ['Aproveitamento', s.aproveitamento === null ? '–' : `${s.aproveitamento}%`],
    ['Questões certas', String(s.questoesCertas)],
    ['Questões erradas', String(s.questoesErradas)],
  ]
  return (
    <div className="pagina">
      <header className="perfil-topo">
        <button className="perfil-foto" onClick={() => editar(true)} aria-label="Editar perfil"><Avatar valor={p.avatar} tamanho={88} /></button>
        <div><h1>{p.nome}</h1><p className="apagado">Estudando desde {new Date(p.criadoEm).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}</p><button className="botao-texto" onClick={() => editar(true)}>Editar perfil</button></div>
        <button className="botao-icone" onClick={() => irPara('/ajustes')} aria-label="Ajustes"><Icone nome="engrenagem" tamanho={26} /></button>
      </header>
      <section className="cartao progresso-trilhas">{TRILHAS.map((t) => {
        const pct = percentualGeral(p, t)
        return <div key={t.id}><p>{t.lei}<small>{fasesConcluidas(p, t)} de {t.fases.length} fases</small></p><div className="cartao-progresso"><strong>{pct}% concluído</strong><Barra valor={pct} rotulo={`Conclusão da ${t.lei}`} /></div></div>
      })}</section>
      <EstadoNuvem />
      <dl className="estatisticas">{dados.map(([r, v]) => <div key={r}><dd>{v}</dd><dt>{r}</dt></div>)}</dl>
      <p className="nota-fonte">Questões certas e erradas contam a sua última resposta. O aproveitamento soma todas as respostas, inclusive lacunas.</p>
      <section className="secao">
        <h2>Conquistas <span className="contagem">{ganhas}/{CONQUISTAS.length}</span></h2>
        {GRUPOS_DE_CONQUISTAS.map((g) => <div key={g.titulo} className="grupo-conquistas"><h3>{g.titulo}</h3><ul className="conquistas">
          {g.itens.map((c) => {
            const em = p.conquistas[c.id]
            const v = Math.min(c.valor(p), c.meta)
            return (
              <li key={c.id} className={em ? 'ganha' : ''}>
                <span className="medalha"><Icone nome={c.icone} tamanho={26} /></span>
                <span className="linha-corpo"><b>{c.titulo}</b><small>{c.descricao}</small>
                  {em ? <small className="verde">Conquistada em {new Date(em).toLocaleDateString('pt-BR')}</small> : c.meta > 1 && <span className="mini-progresso"><Barra valor={(100 * v) / c.meta} rotulo={c.titulo} /><small>{v}/{c.meta}</small></span>}
                </span>
              </li>
            )
          })}
        </ul></div>)}
      </section>
      <button className="botao botao-discreto" onClick={() => irPara('/ajustes')}><Icone nome="engrenagem" /> Ajustes</button>
      {editando && <EditarPerfil aoFechar={() => editar(false)} />}
    </div>
  )
}
