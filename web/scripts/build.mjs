/**
 * Build the standalone web app into web/dist/ with esbuild.
 *
 * The DSH plugin's own build is esbuild-based, and esbuild runs its native
 * binary as a child process (which works in the DSH bundled Node runtime).
 * Vite 8/Rollup native bindings could not be dlopen'ed by that runtime, so
 * this small static build keeps the toolchain identical to the plugin.
 *
 * Optional: VITE_SITE_URL=https://example.com/sleep/ pnpm build
 * (used for the share QR code; otherwise window.location is used at runtime).
 */
import { build } from 'esbuild'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const publicDir = path.join(root, 'public')
const siteUrl = (process.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '')

await fs.rm(dist, { recursive: true, force: true })
await fs.mkdir(path.join(dist, 'assets'), { recursive: true })

const result = await build({
  absWorkingDir: root,
  entryPoints: [path.join(root, 'src/main.jsx')],
  // src/app.jsx lives one level above web/, so its bare "react" imports need
  // web/node_modules on the resolution path.
  nodePaths: [path.join(root, 'node_modules')],
  outdir: path.join(dist, 'assets'),
  entryNames: 'app',
  assetNames: '[name]-[hash]',
  bundle: true,
  format: 'esm',
  target: ['es2020', 'chrome90', 'safari15'],
  jsx: 'automatic',
  minify: true,
  sourcemap: false,
  legalComments: 'none',
  define: {
    'process.env.NODE_ENV': '"production"',
    'import.meta.env.VITE_SITE_URL': JSON.stringify(siteUrl),
  },
  logLevel: 'info',
})

if (result.errors.length) process.exit(1)

// Rewrite the source entry + stylesheet link for the bundled assets.
const template = await fs.readFile(path.join(root, 'index.html'), 'utf8')
const html = template
  .replace(
    '<script type="module" src="/src/main.jsx"></script>',
    '<script type="module" src="./assets/app.js"></script>',
  )
  .replace(
    '</head>',
    '    <link rel="stylesheet" href="./assets/app.css" />\n  </head>',
  )

if (html === template || !html.includes('./assets/app.js')) {
  throw new Error('index.html no longer contains the expected module script tag')
}
await fs.writeFile(path.join(dist, 'index.html'), html)

for (const entry of await fs.readdir(publicDir)) {
  await fs.cp(path.join(publicDir, entry), path.join(dist, entry), { recursive: true })
}

const assets = await fs.readdir(path.join(dist, 'assets'))
if (!assets.includes('app.css')) {
  throw new Error('esbuild did not emit assets/app.css — check the CSS imports')
}

console.log(`Built web/dist (${assets.join(', ')})${siteUrl ? ` · share base ${siteUrl}` : ''}`)
