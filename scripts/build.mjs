/**
 * Bundle src/client.jsx into the DSH browser module-loader artifact client.js.
 *
 * Usage: node scripts/build.mjs
 * esbuild is a build-time-only tool. Set ESBUILD_BIN when it is not on PATH.
 */
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const esbuild = process.env.ESBUILD_BIN || 'esbuild'
const outDir = path.join(root, '.build')
const bodyFile = path.join(outDir, 'client.body.cjs')

fs.mkdirSync(outDir, { recursive: true })
const result = spawnSync(esbuild, [
  path.join(root, 'src/client.jsx'),
  '--bundle',
  '--format=cjs',
  '--platform=browser',
  '--target=es2020',
  '--jsx=automatic',
  '--loader:.css=text',
  '--external:react',
  '--external:react/jsx-runtime',
  '--log-level=warning',
  `--outfile=${bodyFile}`,
], { stdio: 'inherit' })

if (result.status !== 0) {
  process.exit(result.status ?? 1)
}

const body = fs.readFileSync(bodyFile, 'utf8').replace(/\n?\/\/# sourceMappingURL=.*\s*$/u, '')
const wrapped = [
  '/* Built by scripts/build.mjs — do not edit by hand. */',
  'window.__ModuleLoader__.load({',
  `  id: ${JSON.stringify(manifest.name)},`,
  '  factory(require) {',
  '    var module = { exports: {} };',
  '    var exports = module.exports;',
  body,
  '    return module.exports;',
  '  },',
  '});',
  '',
].join('\n')

fs.writeFileSync(path.join(root, 'client.js'), wrapped)
fs.rmSync(outDir, { recursive: true, force: true })
console.log(`Built client.js (${Buffer.byteLength(wrapped)} bytes) for ${manifest.name}`)
