/**
 * Build one self-contained HTML file that opens directly from disk (file://).
 *
 * No server, no CDN, no external stylesheet or icon, no module fetch. The
 * bundle is emitted as a classic script so file:// browsers do not need CORS
 * for module loading. Output: release/sleep-healing-offline.html.
 */
import { build } from 'esbuild'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const repoRoot = path.resolve(root, '..')
const outDir = path.join(repoRoot, 'release')
const outFile = path.join(outDir, 'sleep-healing-offline.html')

const result = await build({
  absWorkingDir: root,
  entryPoints: [path.join(root, 'src/main.jsx')],
  nodePaths: [path.join(root, 'node_modules')],
  outdir: path.join(root, '.offline-build'),
  entryNames: 'app',
  bundle: true,
  format: 'iife',
  target: ['es2020', 'chrome90', 'safari15'],
  jsx: 'automatic',
  minify: true,
  sourcemap: false,
  legalComments: 'none',
  define: {
    'process.env.NODE_ENV': '"production"',
    'import.meta.env.VITE_SITE_URL': '""',
  },
  loader: { '.png': 'dataurl', '.jpg': 'dataurl', '.webp': 'dataurl' },
  write: false,
  logLevel: 'warning',
})

if (result.errors.length) process.exit(1)

const outputs = result.outputFiles || []
const jsFile = outputs.find(file => file.path.endsWith('.js'))
const cssFile = outputs.find(file => file.path.endsWith('.css'))
if (!jsFile) throw new Error('esbuild did not emit a JavaScript bundle')
if (!cssFile) throw new Error('esbuild did not emit a CSS bundle')

const template = await fs.readFile(path.join(root, 'index.html'), 'utf8')
const iconSvg = await fs.readFile(path.join(root, 'public/icon.svg'), 'utf8')
const iconUrl = `data:image/svg+xml;base64,${Buffer.from(iconSvg).toString('base64')}`

const js = jsFile.text.replace(/<\/script/gi, '<\\/script')
const css = cssFile.text.replace(/<\/style/gi, '<\\/style')

if (js.includes('<!--')) throw new Error('inline script contains an HTML comment opener')
if (css.includes('<!--')) throw new Error('inline style contains an HTML comment opener')

let html = template
html = html.replace(
  /<link rel="icon"[^>]*>/,
  () => `<link rel="icon" type="image/svg+xml" href="${iconUrl}" />`,
)
html = html.replace(/\s*<link rel="manifest"[^>]*>/, '')

function replaceOnce (source, needle, replacement) {
  const at = source.indexOf(needle)
  if (at < 0) throw new Error(`index.html no longer contains: ${needle}`)
  return source.slice(0, at) + replacement + source.slice(at + needle.length)
}

html = replaceOnce(html, '</head>', `    <style>${css}</style>\n  </head>`)
html = replaceOnce(
  html,
  '<script type="module" src="/src/main.jsx"></script>',
  `<script>${js}</script>`,
)
html = replaceOnce(
  html,
  '<!doctype html>',
  '<!doctype html>\n<!-- 睡眠疗愈 · 离线单文件版：所有代码和样式都在这个文件里，用浏览器直接打开即可。 -->',
)

for (const [label, marker] of [
  ['source module entry', 'src="/src/main.jsx"'],
  ['manifest link', 'rel="manifest"'],
  ['external icon reference', './icon.svg'],
  ['external stylesheet link', './assets/app.css'],
]) {
  if (html.includes(marker)) throw new Error(`offline HTML still contains ${label}`)
}
if (!html.includes('id="root"') || !html.includes('<style>') || !html.includes('<script>')) {
  throw new Error('offline HTML is missing the root or an inlined asset')
}

await fs.mkdir(outDir, { recursive: true })
await fs.writeFile(outFile, html)
const kb = Math.round(Buffer.byteLength(html) / 1024)
console.log(`Built ${path.relative(repoRoot, outFile)} (${kb} KB, fully self-contained)`)
