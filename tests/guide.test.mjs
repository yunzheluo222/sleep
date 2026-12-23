import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import * as M from '../src/model.js'
import { en, zh } from '../src/locales.js'

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const source = fs.readFileSync(path.join(packageRoot, 'src/client.jsx'), 'utf8')
const css = fs.readFileSync(path.join(packageRoot, 'src/styles.css'), 'utf8')

test('the first-run guide is remembered without changing older stored states', () => {
  assert.equal(M.emptyState().guideSeen, false)
  assert.equal(M.sanitizeState(M.emptyState()).guideSeen, false)
  assert.equal(M.sanitizeState({ ...M.emptyState(), guideSeen: true }).guideSeen, true)
  assert.equal(M.sanitizeState({ ...M.emptyState(), guideSeen: 'true' }).guideSeen, false)

  const legacy = { ...M.emptyState() }
  delete legacy.guideSeen
  assert.equal(M.sanitizeState(legacy).guideSeen, false)
})

test('the guide opens once, can be reopened from the footer, and the daily helper copy is retired', () => {
  assert.match(source, /function GuideDialog/)
  assert.match(source, /if \(state\.guideSeen\) return/)
  assert.match(source, /setDialog\(current => current \?\? \{ type: 'guide' \}\)/)
  assert.match(source, /function closeGuide\(\)/)
  assert.match(source, /if \(!state\.guideSeen\) commit\(\{ \.\.\.state, guideSeen: true \}\)/)
  assert.match(source, /onClick=\{\(\) => setDialog\(\{ type: 'guide' \}\)\}/)
  assert.match(source, /\{dialog\?\.type === 'guide' \? \(/)

  for (const key of ['guide.title', 'guide.intro', 'guide.close', 'guide.dateTitle', 'guide.sleepTitle', 'guide.sleepNote', 'guide.stateTitle', 'guide.reviewTitle', 'guide.reviewBody', 'guide.aiTitle', 'guide.aiBody', 'footer.guide', 'form.sleepPreviewInline']) {
    assert.ok(en[key], `missing en ${key}`)
    assert.ok(zh[key], `missing zh ${key}`)
  }

  assert.match(source, /sc-sleepPreviewInline/)
  assert.match(css, /\.sc-sleepPreviewInline \{/)
  assert.doesNotMatch(source, /sc-date-hint|sc-window-preview|sc-sleep-help/)
  assert.doesNotMatch(source, /t\('form\.sleepPreview'/)
  for (const helper of ['form.dateHint', 'form.dateFixed', 'form.sleepHelp', 'form.stateHint', 'form.factorsHint']) {
    assert.ok(source.includes(`t('${helper}')`), `${helper} should remain available to the guide`)
  }
})
