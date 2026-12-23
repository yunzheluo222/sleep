/**
 * Zero-dependency static server for checking the built site locally.
 * Usage: pnpm preview   (PORT=4173 HOST=127.0.0.1 by default)
 */
import { createServer } from 'node:http'
import { existsSync } from 'node:fs'
import { readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const host = process.env.HOST || '127.0.0.1'
const port = Number(process.env.PORT || 4173)

if (!existsSync(path.join(root, 'index.html'))) {
  console.error('dist/index.html 不存在，请先运行 pnpm build。')
  process.exit(1)
}

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
}

const server = createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' })
    response.end('Method not allowed')
    return
  }

  try {
    const url = new URL(request.url || '/', `http://${host}`)
    let pathname = decodeURIComponent(url.pathname)
    if (pathname.endsWith('/')) pathname += 'index.html'
    let target = path.resolve(root, `.${pathname}`)
    if (target !== root && !target.startsWith(root + path.sep)) {
      response.writeHead(403)
      response.end('Forbidden')
      return
    }

    let info = await stat(target).catch(() => null)
    if (!info || !info.isFile()) {
      // Fall back to index.html only for route-like paths, never for missing assets.
      if (path.extname(pathname)) {
        response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
        response.end('Not found')
        return
      }
      target = path.join(root, 'index.html')
      info = await stat(target)
    }

    const body = await readFile(target)
    response.writeHead(200, {
      'Content-Type': contentTypes[path.extname(target).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-store',
      'Content-Length': body.byteLength,
    })
    response.end(request.method === 'HEAD' ? undefined : body)
  } catch (error) {
    response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' })
    response.end(`Server error: ${error?.message || 'unknown'}`)
  }
})

server.listen(port, host, () => {
  console.log(`睡眠疗愈 web preview → http://${host}:${port}/`)
})
