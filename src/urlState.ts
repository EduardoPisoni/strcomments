// Keeps the selected comment type in the URL (?type=block) so it can be
// bookmarked and shared, without reloading the page.

const PARAM = 'type'

export function readTypeParam(): string | null {
  return new URLSearchParams(window.location.search).get(PARAM)
}

export function writeTypeParam(type: string): void {
  const url = new URL(window.location.href)
  url.searchParams.set(PARAM, type)
  window.history.replaceState(null, '', url)
}
