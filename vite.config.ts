import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const listar = (dir: string): string[] => readdirSync(dir).flatMap((n) => { const p = join(dir, n); return statSync(p).isDirectory() ? listar(p) : [p] })

/** Gera sw.js com a lista exata de arquivos da compilação, para uso sem internet. */
function serviceWorker(): Plugin {
  return {
    name: 'service-worker',
    apply: 'build',
    generateBundle(_, pacote) {
      const publicos = listar('public').map((p) => relative('public', p)).filter((p) => !p.endsWith('.DS_Store') && !p.startsWith('baixar'))
      const arquivos = [...new Set(['./', ...Object.keys(pacote), ...publicos])].sort()
      const h = createHash('sha256')
      for (const [nome, a] of Object.entries(pacote)) h.update(nome).update(a.type === 'chunk' ? a.code : a.source)
      for (const p of publicos) h.update(p).update(readFileSync(join('public', p)))
      const modelo = readFileSync('src/sw.modelo.js', 'utf8')
      this.emitFile({ type: 'asset', fileName: 'sw.js', source: modelo.replace('__VERSAO__', h.digest('hex').slice(0, 12)).replace('__ARQUIVOS__', JSON.stringify(arquivos)) })
    },
  }
}

// base relativa: funciona na raiz de um domínio ou em uma subpasta.
export default defineConfig({ base: './', plugins: [react(), serviceWorker()] })
