import { quoteSourceLabel } from './quotes.js'

const SERIF_FONT = '"Songti SC", "STSong", "Noto Serif CJK SC", "Source Han Serif SC", "SimSun", serif'
const SANS_FONT = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif'
const DISPLAY_FONT = 'Georgia, "Times New Roman", serif'

export const SHARE_CARD_WIDTH = 1080
export const SHARE_CARD_HEIGHT = 1440
export const SHARE_QR_BOX = Object.freeze({ x: 794, y: 1104, size: 186, padding: 15 })

// Chinese typography rules: closing punctuation never starts a line, and
// opening punctuation never ends one. Moving the neighbouring character down
// with the mark is preferable to leaving a punctuation-only orphan line.
const NO_LINE_START = '，。、；：！？）》」』”’…．,.!?;:)]}'
const NO_LINE_END = '（《「『“‘([{'

/** Load an image (for example the official mini-program code) for the canvas. */
export function loadShareImage(src) {
  return new Promise((resolve, reject) => {
    if (!src) {
      reject(new Error('Missing share image URL'))
      return
    }
    const image = new Image()
    image.decoding = 'async'
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('Share image failed to load'))
    image.src = src
  })
}

/**
 * Wrap a paragraph by the real measured width. Chinese has no word spaces, so
 * this is deliberately character-based; explicit newlines are preserved.
 */
export function wrapText(text, maxWidth, measure) {
  const lines = []
  const paragraphs = String(text ?? '').replace(/\r\n?/g, '\n').split('\n')
  for (const paragraph of paragraphs) {
    if (!paragraph) {
      lines.push('')
      continue
    }
    let line = ''
    for (const char of Array.from(paragraph)) {
      const candidate = line + char
      if (line && measure(candidate) > maxWidth) {
        const chars = Array.from(line)
        const last = chars[chars.length - 1]
        if (chars.length > 1 && (NO_LINE_START.includes(char) || NO_LINE_END.includes(last))) {
          chars.pop()
          lines.push(chars.join(''))
          line = last + char
        } else {
          lines.push(line)
          line = char
        }
      } else {
        line = candidate
      }
    }
    if (line) lines.push(line)
  }
  return lines
}

export function fitQuoteText(ctx, text, options = {}) {
  const maxWidth = options.maxWidth ?? 880
  const maxHeight = options.maxHeight ?? 630
  const maxSize = options.maxSize ?? 82
  const minSize = options.minSize ?? 46
  const step = options.step ?? 4
  let chosen = null

  for (let size = maxSize; size >= minSize; size -= step) {
    ctx.font = `500 ${size}px ${SERIF_FONT}`
    const lines = wrapText(text, maxWidth, value => ctx.measureText(value).width)
    const lineHeight = Math.round(size * 1.62)
    chosen = { size, lineHeight, lines }
    const lastLine = Array.from(lines[lines.length - 1] ?? '')
    const lonelyTail = lines.length > 1 && lastLine.length < 3
    if (lines.length * lineHeight <= maxHeight && !lonelyTail) return chosen
  }
  return chosen ?? { size: minSize, lineHeight: Math.round(minSize * 1.62), lines: [] }
}

function roundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.arcTo(x + width, y, x + width, y + height, radius)
  ctx.arcTo(x + width, y + height, x, y + height, radius)
  ctx.arcTo(x, y + height, x, y, radius)
  ctx.arcTo(x, y, x + width, y, radius)
  ctx.closePath()
}

function fitSource(ctx, text, maxWidth) {
  let chosen = null
  for (const size of [30, 28, 26, 24, 22]) {
    ctx.font = `400 ${size}px ${SANS_FONT}`
    const lines = wrapText(text, maxWidth, value => ctx.measureText(value).width)
    chosen = { fontSize: size, lineHeight: Math.round(size * 1.5), lines }
    const lastLine = Array.from(lines[lines.length - 1] ?? '')
    const shortTail = lines.length === 2 && lastLine.length < 8
    if (lines.length === 1 || (lines.length === 2 && !shortTail)) return chosen
  }
  return chosen ?? { fontSize: 22, lineHeight: 33, lines: [] }
}

function drawMiniProgramCode(ctx, options = {}) {
  const box = SHARE_QR_BOX
  const innerX = box.x + box.padding
  const innerY = box.y + box.padding
  const innerSize = box.size - box.padding * 2
  const image = options.image ?? null
  const label = String(options.label ?? '小程序码')
  const placeholder = String(options.placeholder ?? '占位')
  const hint = String((image ? options.caption : options.placeholderHint) ?? '')

  ctx.save()
  roundedRect(ctx, box.x, box.y, box.size, box.size, 18)
  ctx.fillStyle = '#fffdf8'
  ctx.fill()
  ctx.strokeStyle = 'rgba(99, 77, 64, 0.20)'
  ctx.lineWidth = 2
  ctx.stroke()

  if (image) {
    ctx.save()
    roundedRect(ctx, innerX, innerY, innerSize, innerSize, 8)
    ctx.clip()
    // The QR is drawn at 156 px; nearest-neighbour keeps its modules crisp
    // enough for a phone camera to decode the embedded code reliably.
    ctx.imageSmoothingEnabled = false
    ctx.drawImage(image, innerX, innerY, innerSize, innerSize)
    ctx.restore()
  } else {
    ctx.save()
    ctx.strokeStyle = '#c6ac97'
    ctx.lineWidth = 2
    ctx.setLineDash([8, 7])
    roundedRect(ctx, innerX, innerY, innerSize, innerSize, 8)
    ctx.stroke()
    ctx.setLineDash([])

    // Quiet corner brackets make the space read as a scan target until the
    // real code replaces this non-scannable placeholder.
    const corner = 20
    const inset = 9
    ctx.strokeStyle = '#b28f77'
    ctx.lineWidth = 3
    for (const [cx, cy, dx, dy] of [
      [innerX + inset, innerY + inset, 1, 1],
      [innerX + innerSize - inset, innerY + inset, -1, 1],
      [innerX + inset, innerY + innerSize - inset, 1, -1],
      [innerX + innerSize - inset, innerY + innerSize - inset, -1, -1],
    ]) {
      ctx.beginPath()
      ctx.moveTo(cx, cy + dy * corner)
      ctx.lineTo(cx, cy)
      ctx.lineTo(cx + dx * corner, cy)
      ctx.stroke()
    }

    ctx.fillStyle = '#66564f'
    ctx.font = `600 22px ${SANS_FONT}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(label, innerX + innerSize / 2, innerY + innerSize / 2 - 18)
    ctx.fillStyle = '#98715a'
    ctx.font = `500 18px ${SANS_FONT}`
    ctx.fillText(placeholder, innerX + innerSize / 2, innerY + innerSize / 2 + 14)
    ctx.restore()
  }

  if (hint) {
    ctx.textAlign = 'right'
    ctx.textBaseline = 'top'
    ctx.fillStyle = '#75645c'
    ctx.font = `500 22px ${SANS_FONT}`
    ctx.fillText(hint, box.x + box.size, box.y + box.size + 14)
  }
  ctx.restore()
}

/**
 * Draw a warm, text-led 1080 × 1440 share card. The caller owns the canvas
 * element and decides how to save it (toBlob); this function only draws.
 */
export function drawShareCard(canvas, data) {
  const width = SHARE_CARD_WIDTH
  const height = SHARE_CARD_HEIGHT
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return null

  const quote = data?.quote ?? {}
  const dateText = String(data?.dateText ?? '')
  const weekdayText = String(data?.weekdayText ?? '')
  const yearText = String(data?.yearText ?? '')
  const brand = String(data?.brand ?? '')
  const tagline = String(data?.tagline ?? '')
  const miniProgram = data?.miniProgram ?? {}

  // Paper and dawn light.
  const background = ctx.createLinearGradient(0, 0, width, height)
  background.addColorStop(0, '#fffaf1')
  background.addColorStop(0.55, '#f7ebdc')
  background.addColorStop(1, '#e9e0e9')
  ctx.fillStyle = background
  ctx.fillRect(0, 0, width, height)

  const sunrise = ctx.createRadialGradient(880, 190, 30, 880, 190, 420)
  sunrise.addColorStop(0, 'rgba(255, 198, 139, 0.62)')
  sunrise.addColorStop(0.48, 'rgba(255, 222, 176, 0.25)')
  sunrise.addColorStop(1, 'rgba(255, 222, 176, 0)')
  ctx.fillStyle = sunrise
  ctx.fillRect(0, 0, width, 760)

  const lowGlow = ctx.createRadialGradient(60, 1200, 10, 60, 1200, 520)
  lowGlow.addColorStop(0, 'rgba(219, 184, 214, 0.35)')
  lowGlow.addColorStop(1, 'rgba(219, 184, 214, 0)')
  ctx.fillStyle = lowGlow
  ctx.fillRect(0, 700, 640, 740)

  // Quiet arcs suggesting the rhythm of a day.
  ctx.save()
  ctx.strokeStyle = 'rgba(146, 105, 80, 0.18)'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.arc(1040, 1540, 610, Math.PI, Math.PI * 1.5)
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(1040, 1540, 500, Math.PI, Math.PI * 1.5)
  ctx.stroke()
  ctx.restore()

  // Fine paper border.
  roundedRect(ctx, 40, 40, width - 80, height - 80, 28)
  ctx.strokeStyle = 'rgba(99, 77, 64, 0.16)'
  ctx.lineWidth = 2
  ctx.stroke()

  ctx.textBaseline = 'top'
  ctx.textAlign = 'left'

  // Header: brand on the left, date on the right.
  ctx.fillStyle = '#906344'
  ctx.font = `600 32px ${SANS_FONT}`
  ctx.fillText(brand, 100, 112)

  ctx.textAlign = 'right'
  ctx.fillStyle = '#66564f'
  ctx.font = `500 32px ${SANS_FONT}`
  ctx.fillText(dateText, 980, 98)
  ctx.fillStyle = '#908079'
  ctx.font = `400 26px ${SANS_FONT}`
  ctx.fillText(weekdayText, 980, 146)

  // Accent stroke and opening quotation mark.
  ctx.fillStyle = '#c1885f'
  roundedRect(ctx, 100, 230, 76, 5, 2.5)
  ctx.fill()
  ctx.textAlign = 'left'
  ctx.fillStyle = 'rgba(180, 120, 78, 0.26)'
  ctx.font = `400 142px ${DISPLAY_FONT}`
  ctx.fillText('“', 88, 270)

  // Main quote, sized to breathe without spilling into the source.
  const fitted = fitQuoteText(ctx, quote.text ?? '', { maxWidth: 880, maxHeight: 560, maxSize: 82, minSize: 46 })
  ctx.font = `500 ${fitted.size}px ${SERIF_FONT}`
  ctx.fillStyle = '#2e292c'
  let y = 380
  for (const line of fitted.lines) {
    ctx.fillText(line, 100, y)
    y += fitted.lineHeight
  }

  // Source, right-aligned lower in the quote block.
  const sourceLabel = quoteSourceLabel(quote)
  const sourceText = sourceLabel ? `—— ${sourceLabel}` : ''
  if (sourceText) {
    const source = fitSource(ctx, sourceText, 820)
    ctx.font = `400 ${source.fontSize}px ${SANS_FONT}`
    ctx.fillStyle = '#75645c'
    ctx.textAlign = 'right'
    let sourceY = Math.min(1010, y + 54)
    for (const line of source.lines) {
      ctx.fillText(line, 980, sourceY)
      sourceY += source.lineHeight
    }
    ctx.textAlign = 'left'
  }

  // Footer.
  ctx.strokeStyle = 'rgba(106, 82, 68, 0.18)'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(100, 1090)
  ctx.lineTo(980, 1090)
  ctx.stroke()

  ctx.fillStyle = '#4d3d36'
  ctx.font = `500 32px ${SANS_FONT}`
  ctx.fillText(tagline, 100, 1146)

  ctx.fillStyle = '#91827a'
  ctx.font = `400 26px ${SANS_FONT}`
  ctx.fillText(yearText, 100, 1204)
  ctx.textAlign = 'left'
  ctx.textBaseline = 'top'

  drawMiniProgramCode(ctx, miniProgram)

  return canvas
}
