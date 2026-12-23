/**
 * Membangun path relatif menuju halaman kuis ('/' atau '/?...') sambil
 * meneruskan parameter query/UTM yang valid secara aman (bebas open redirect).
 */
export function buildQuizUrl(search: string): string {
  const trimmed = search.trim()
  if (!trimmed) {
    return '/'
  }

  const withoutHash = trimmed.split('#')[0] ?? ''
  const queryPart = withoutHash.startsWith('?')
    ? withoutHash.slice(1)
    : withoutHash

  if (!queryPart.trim()) {
    return '/'
  }

  const params = new URLSearchParams(queryPart)
  const serialized = params.toString()

  if (!serialized) {
    return '/'
  }

  return `/?${serialized}`
}
