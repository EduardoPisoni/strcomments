export type CommentStyleId = 'c' | 'double-dash' | 'double-slash' | 'hash' | 'html'

interface BaseStyle {
  id: CommentStyleId
  /** Delimiters as shown to the user, e.g. "/* *\/". */
  label: string
  /** Languages that use this style, for display. */
  languages: string
}

/** Comment wrapped by an opening and a closing line, e.g. /* ... *\/. */
interface WrapStyle extends BaseStyle {
  kind: 'wrap'
  open: string
  close: string
  /** Sequences that would end the comment early, and what replaces them. */
  terminators: ReadonlyArray<readonly [sequence: string, replacement: string]>
}

/** Comment where every line starts with a prefix, e.g. -- ... */
interface LineStyle extends BaseStyle {
  kind: 'line'
  prefix: string
}

export type CommentStyle = WrapStyle | LineStyle

export const DEFAULT_STYLE: CommentStyleId = 'c'

export const COMMENT_STYLES: Record<CommentStyleId, CommentStyle> = {
  c: {
    id: 'c',
    label: '/* */',
    languages: 'SQL, JavaScript, TypeScript, C, Java, CSS, PHP',
    kind: 'wrap',
    open: '/*',
    close: '*/',
    terminators: [['*/', '* /']],
  },
  'double-dash': {
    id: 'double-dash',
    label: '--',
    languages: 'SQL, Lua, Haskell',
    kind: 'line',
    prefix: '--',
  },
  'double-slash': {
    id: 'double-slash',
    label: '//',
    languages: 'JavaScript, TypeScript, C#, Go, Java',
    kind: 'line',
    prefix: '//',
  },
  hash: {
    id: 'hash',
    label: '#',
    languages: 'Python, Shell, Ruby, YAML',
    kind: 'line',
    prefix: '#',
  },
  html: {
    id: 'html',
    label: '<!-- -->',
    languages: 'HTML, XML, Markdown',
    kind: 'wrap',
    open: '<!--',
    close: '-->',
    terminators: [
      ['-->', '-- >'],
      ['--!>', '-- !>'],
    ],
  },
}

export function isCommentStyleId(value: unknown): value is CommentStyleId {
  return typeof value === 'string' && Object.hasOwn(COMMENT_STYLES, value)
}

/** Text placed before the content of every line (empty for wrap styles). */
export function linePrefix(styleId: CommentStyleId): string {
  const style = COMMENT_STYLES[styleId]
  return style.kind === 'line' ? `${style.prefix} ` : ''
}

/** True when the text contains a sequence that would end the comment early. */
export function hasTerminator(text: string, styleId: CommentStyleId): boolean {
  const style = COMMENT_STYLES[styleId]
  return style.kind === 'wrap' && style.terminators.some(([sequence]) => text.includes(sequence))
}

/** Breaks up sequences that would end the comment early, e.g. "*\/" becomes "* /". */
export function escapeTerminators(text: string, styleId: CommentStyleId): string {
  const style = COMMENT_STYLES[styleId]
  if (style.kind !== 'wrap') return text
  return style.terminators.reduce((result, [sequence, replacement]) => result.replaceAll(sequence, replacement), text)
}

/** Wraps already-formatted rows in the comment delimiters of the style. */
export function renderComment(rows: string[], styleId: CommentStyleId, lineBreak: string): string {
  const style = COMMENT_STYLES[styleId]
  const lines = style.kind === 'wrap' ? [style.open, ...rows, style.close] : rows.map((row) => linePrefix(styleId) + row)
  return lines.join(lineBreak)
}
