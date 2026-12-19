export const host = (url: string) => { try { return new URL(url).host } catch { return url } }
export const deep = (base: string, path: string) => `${base.replace(/\/$/, '')}/${path}`
export function normalizeUrl(raw: string): string {
  const t = raw.trim()
  if (!t) return ''
  return /^https?:\/\//i.test(t) ? t : `https://${t}`
}
export const isValidUrl = (raw: string) => { try { return new URL(normalizeUrl(raw)).host.includes('.') } catch { return false } }
