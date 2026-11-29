import { splitLines } from './text'

export interface BlockOptions {
  /** Convert the text to uppercase. */
  uppercase?: boolean
  /** Add an empty row above and below the text. */
  whiteLines?: boolean
  /** Line separator used in the output. */
  lineBreak?: string
}

/** Minimum spaces between the text and each side border. */
const SIDE_PADDING = 10
/** Minimum total width of a row, borders included. */
const MIN_WIDTH = 24
const BORDER_CHAR = '-'

const roundUpToEven = (n: number) => (n % 2 === 0 ? n : n + 1)

/**
 * Builds a "Title Block" comment: the text centered inside a bordered box.
 *
 * ```
 * /*
 * |----------------------------------|
 * |          Section title           |
 * |----------------------------------|
 * *\/
 * ```
 *
 * Returns an empty string when the text has no visible content.
 */
export function createBlockComment(text: string, options: BlockOptions = {}): string {
  const { uppercase = false, whiteLines = false, lineBreak = '\n' } = options

  if (text.trim() === '') return ''

  const lines = splitLines(text).map((line) => (uppercase ? line.toUpperCase() : line))

  // Text widths are rounded up to even so every line centers exactly.
  const longest = Math.max(...lines.map((line) => line.length))
  const innerWidth = Math.max(roundUpToEven(longest) + SIDE_PADDING * 2, MIN_WIDTH - 2)

  const row = (content: string) => `|${content}|`
  const fill = (char: string) => row(char.repeat(innerWidth))
  const centered = (line: string) => {
    const content = line.length % 2 === 0 ? line : line + ' '
    const side = ' '.repeat((innerWidth - content.length) / 2)
    return row(side + content + side)
  }

  const border = fill(BORDER_CHAR)
  const blank = fill(' ')

  return [
    '/*',
    border,
    ...(whiteLines ? [blank] : []),
    ...lines.map(centered),
    ...(whiteLines ? [blank] : []),
    border,
    '*/',
  ].join(lineBreak)
}
