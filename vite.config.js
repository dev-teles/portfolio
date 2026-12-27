import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const VARIAVEIS = ['RESEND_API_KEY', 'CHAMADO_PARA', 'CHAMADO_DE']

/** Lê o .env.local do zero: valores antigos em process.env teriam prioridade sobre o arquivo. */
function lerVariaveis(mode) {
  for (const nome of VARIAVEIS) delete process.env[nome]
  return loadEnv(mode, import.meta.dirname, '')
}

/** Em desenvolvimento, atende /api/chamado como a Vercel faz em produção. */
function apiLocal(env) {
  return {
    name: 'api-local',
    configureServer(server) {
      server.middlewares.use('/api/chamado', async (req, res) => {
        try {
          if (req.method !== 'POST') {
            res.statusCode = 405
            return res.end()
          }
          for (const nome of VARIAVEIS) process.env[nome] = env[nome] ?? ''
          const { POST } = await server.ssrLoadModule('/api/chamado.js')
          const partes = []
          for await (const parte of req) partes.push(parte)
          const resposta = await POST(
            new Request(`http://${req.headers.host}/api/chamado`, {
              method: 'POST',
              headers: req.headers,
              body: Buffer.concat(partes),
            }),
          )
          res.writeHead(resposta.status, { 'Content-Type': 'application/json' })
          res.end(await resposta.text())
        } catch (e) {
          server.config.logger.error(e.stack)
          res.statusCode = 500
          res.end()
        }
      })
    },
  }
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), apiLocal(lerVariaveis(mode))],
  base: '/',
}))
