import { irPara } from '../rotas'
import { Icone } from './Icone'

export const Voltar = ({ para }: { para: string }) => <button className="voltar" onClick={() => irPara(para)}><Icone nome="seta" /> Voltar</button>
