import qrcode from 'qrcode-generator'

/**
 * A public URL for the share-card QR code.
 *
 * In production this is the current GitHub Pages URL. For local previews set
 * VITE_SITE_URL (for example https://yunzheluo222.github.io/sleep/) and the
 * QR will point there instead; without it, localhost shows a placeholder.
 */
export function resolveShareUrl() {
  let explicit = ''
  try {
    explicit = typeof import.meta.env.VITE_SITE_URL === 'string'
      ? import.meta.env.VITE_SITE_URL.trim()
      : ''
  } catch {
    // Plain Node (logic tests) has no import.meta.env; the browser build defines it.
  }
  try {
    if (explicit) {
      const url = new URL(explicit)
      url.hash = ''
      url.search = ''
      return url.toString()
    }
    const { protocol, hostname, pathname, origin } = window.location
    if (protocol !== 'https:' && protocol !== 'http:') return ''
    if (hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]') return ''
    let path = pathname
    if (path.endsWith('/index.html')) path = path.slice(0, -'index.html'.length)
    if (!path) path = '/'
    return `${origin}${path}`
  } catch {
    return ''
  }
}

export function qrDataUrl(text) {
  if (!text) return ''
  try {
    const qr = qrcode(0, 'M')
    qr.addData(text)
    qr.make()
    return qr.createDataURL(4, 0)
  } catch {
    return ''
  }
}
