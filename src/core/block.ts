import { DEFAULT_STYLE, escapeTerminators, linePrefix, renderComment, type CommentStyleId } from './styles'
import { splitLines, wrapLine } from './text'

export interface BlockOptions {
  /** Convert the text to uppercase. */
  uppercase?: boolean
  /** Add an empty row above and below the text. */
  whiteLines?: boolean
  /** Comment delimiters to use. Defaults to C-style (/* *\/). */
  style?: CommentStyleId
  /**
   * Maximum width of each output line, comment prefix included. Longer text
   * is wrapped. No limit when omitted. The box never gets narrower than
   * {@link MIN_BLOCK_WIDTH} plus the style's line prefix.
   */
  maxWidth?: number
  /** Line separator used in the output. */
  lineBreak?: string
}

/** Minimum spaces between the text and each side border. */
const SIDE_PADDING = 10
/** Minimum total width of a row, borders included. */
export const MIN_BLOCK_WIDTH = 24
const BORDER_CHAR = '-'

const roundUpToEven = (n: number) => (n % 2 === 0 ? n : n + 1)
const roundDownToEven = (n: number) => (n % 2 === 0 ? n : n - 1)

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
 * Sequences that would end the comment early (like "*\/") are broken up.
 * Returns an empty string when the text has no visible content.
 */
export function createBlockComment(text: string, options: BlockOptions = {}): string {
  const { uppercase = false, whiteLines = false, style = DEFAULT_STYLE, maxWidth, lineBreak = '\n' } = options

  if (text.trim() === '') return ''

  let lines = splitLines(text)
    .map((line) => (uppercase ? line.toUpperCase() : line))
    .map((line) => escapeTerminators(line, style))

  if (maxWidth !== undefined) {
    // Room left for text after the prefix, the two borders and the padding.
    // Kept even so wrapped lines still center exactly.
    const textWidth = roundDownToEven(maxWidth - linePrefix(style).length - 2 - SIDE_PADDING * 2)
    lines = lines.flatMap((line) => wrapLine(line, Math.max(textWidth, 2)))
  }

  // Text widths are rounded up to even so every line centers exactly.
  const longest = Math.max(...lines.map((line) => line.length))
  const innerWidth = Math.max(roundUpToEven(longest) + SIDE_PADDING * 2, MIN_BLOCK_WIDTH - 2)

  const row = (content: string) => `|${content}|`
  const fill = (char: string) => row(char.repeat(innerWidth))
  const centered = (line: string) => {
    const content = line.length % 2 === 0 ? line : line + ' '
    const side = ' '.repeat((innerWidth - content.length) / 2)
    return row(side + content + side)
  }

  const border = fill(BORDER_CHAR)
  const blank = fill(' ')

  const rows = [
    border,
    ...(whiteLines ? [blank] : []),
    ...lines.map(centered),
    ...(whiteLines ? [blank] : []),
    border,
  ]

  return renderComment(rows, style, lineBreak)
}
