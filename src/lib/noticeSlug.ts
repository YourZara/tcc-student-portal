export function toSlug(title: string, url: string): string {
  const ascii = title
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-{2,}/g, '-')
    .slice(0, 60)

  // Stable short hash keeps slugs unique even for duplicate or non-Latin titles.
  const key = `${title}|${url}`
  let hash = 0
  for (let i = 0; i < key.length; i += 1) {
    hash = (Math.imul(hash, 31) + key.charCodeAt(i)) | 0
  }
  const suffix = (hash >>> 0).toString(36).padStart(6, '0').slice(0, 6)
  return ascii ? `${ascii}-${suffix}` : `notice-${suffix}`
}
