const maxLength = 4096

// Chromium reports the hovered href; keep it as display text and drop unsafe values.
export function linkDestination(value: unknown): string {
  if (typeof value !== 'string' || !value || value.length > maxLength) return ''
  for (let index = 0; index < value.length; index++) {
    const code = value.charCodeAt(index)
    if (code < 32 || code === 127) return ''
  }
  return value
}
