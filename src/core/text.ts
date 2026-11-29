/** Splits text into lines (accepting LF and CRLF) and trims each one. */
export function splitLines(text: string): string[] {
  return text.split(/\r?\n/).map((line) => line.trim())
}

/**
 * Wraps a line so no piece is longer than `width`, breaking at spaces when
 * possible and splitting words that are longer than `width` on their own.
 */
export function wrapLine(line: string, width: number): string[] {
  if (line.length <= width) return [line]

  const pieces: string[] = []
  let current = ''

  for (const word of line.split(/\s+/)) {
    let rest = word
    while (rest.length > width) {
      if (current) {
        pieces.push(current)
        current = ''
      }
      pieces.push(rest.slice(0, width))
      rest = rest.slice(width)
    }

    if (!current) current = rest
    else if (current.length + 1 + rest.length <= width) current += ` ${rest}`
    else {
      pieces.push(current)
      current = rest
    }
  }

  if (current) pieces.push(current)
  return pieces
}
