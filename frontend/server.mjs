import { createServer } from 'node:http'
import { Readable } from 'node:stream'
import { createReadStream, existsSync, statSync } from 'node:fs'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'

import app from './dist/server/server.js'

const host = process.env.HOST || '0.0.0.0'
const port = Number(process.env.PORT || 3001)
const rootDir = fileURLToPath(new URL('.', import.meta.url))
const clientDir = join(rootDir, 'dist', 'client')

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
 }

function tryServeStatic(req, res) {
  const requestPath = new URL(req.url || '/', `http://${req.headers.host || `${host}:${port}`}`).pathname
  const normalizedPath = normalize(decodeURIComponent(requestPath)).replace(/^(\.\.[/\\])+/, '')
  const filePath = join(clientDir, normalizedPath)

  if (!filePath.startsWith(clientDir) || !existsSync(filePath) || !statSync(filePath).isFile()) {
    return false
  }

  const contentType = contentTypes[extname(filePath)] || 'application/octet-stream'
  res.statusCode = 200
  res.setHeader('content-type', contentType)
  createReadStream(filePath).pipe(res)
  return true
}

const server = createServer(async (req, res) => {
  try {
    if (req.method === 'GET' || req.method === 'HEAD') {
      if (tryServeStatic(req, res)) {
        return
      }
    }

    const protocol = req.headers['x-forwarded-proto'] || 'http'
    const originHost = req.headers.host || `${host}:${port}`
    const url = new URL(req.url || '/', `${protocol}://${originHost}`)

    const request = new Request(url, {
      method: req.method,
      headers: new Headers(req.headers),
      body: req.method === 'GET' || req.method === 'HEAD' ? undefined : Readable.toWeb(req),
      duplex: 'half',
    })

    const response = await app.fetch(request)

    res.statusCode = response.status
    res.statusMessage = response.statusText

    response.headers.forEach((value, key) => {
      res.setHeader(key, value)
    })

    if (!response.body) {
      res.end()
      return
    }

    Readable.fromWeb(response.body).pipe(res)
  } catch (error) {
    console.error(error)
    res.statusCode = 500
    res.setHeader('content-type', 'text/plain; charset=utf-8')
    res.end('Internal Server Error')
  }
})

server.listen(port, host, () => {
  console.log(`Photocopy Hoang Dung listening on http://${host}:${port}`)
})
