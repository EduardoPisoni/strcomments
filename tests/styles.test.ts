import { describe, expect, it } from 'vitest'
import { createBlockComment, hasTerminator, type CommentStyleId } from '../src/core'

const box = ['|----------------------|', '|          Hi          |', '|----------------------|']

describe('comment styles', () => {
  it.each<[CommentStyleId, string[]]>([
    ['c', ['/*', ...box, '*/']],
    ['html', ['<!--', ...box, '-->']],
    ['double-dash', box.map((row) => `-- ${row}`)],
    ['double-slash', box.map((row) => `// ${row}`)],
    ['hash', box.map((row) => `# ${row}`)],
  ])('%s', (style, expected) => {
    expect(createBlockComment('Hi', { style })).toBe(expected.join('\n'))
  })

  it('defaults to C-style', () => {
    expect(createBlockComment('Hi')).toBe(createBlockComment('Hi', { style: 'c' }))
  })
})

describe('comment terminators in the text', () => {
  it('breaks up */ in C-style comments', () => {
    const result = createBlockComment('end */ here', { style: 'c' })
    expect(result).toContain('end * / here')
    expect(result.slice(0, -2)).not.toContain('*/')
  })

  it('breaks up --> and --!> in HTML comments', () => {
    const result = createBlockComment('a --> b --!> c', { style: 'html' })
    expect(result).toContain('a -- > b -- !> c')
    expect(result.slice(0, -3)).not.toContain('-->')
    expect(result).not.toContain('--!>')
  })

  it('keeps */ unchanged in line comments', () => {
    expect(createBlockComment('end */ here', { style: 'double-dash' })).toContain('end */ here')
  })

  it('detects terminators per style', () => {
    expect(hasTerminator('a */ b', 'c')).toBe(true)
    expect(hasTerminator('a --> b', 'html')).toBe(true)
    expect(hasTerminator('a */ b', 'html')).toBe(false)
    expect(hasTerminator('a */ b', 'hash')).toBe(false)
    expect(hasTerminator('plain text', 'c')).toBe(false)
  })
})

describe('maxWidth', () => {
  const longText = 'This is a fairly long section title that should wrap nicely at word boundaries'
  const styles: CommentStyleId[] = ['c', 'html', 'double-dash', 'double-slash', 'hash']
  const widths = [30, 40, 41, 60, 80]

  for (const style of styles) {
    for (const maxWidth of widths) {
      it(`keeps ${style} lines within ${maxWidth} columns`, () => {
        const lines = createBlockComment(longText, { style, maxWidth, whiteLines: true }).split('\n')
        for (const line of lines) expect(line.length).toBeLessThanOrEqual(maxWidth)
      })
    }
  }

  it('wraps at spaces without losing words', () => {
    const rows = createBlockComment(longText, { maxWidth: 50 }).split('\n').slice(2, -2)
    const words = rows.map((row) => row.slice(1, -1).trim()).join(' ')
    expect(words).toBe(longText)
    expect(rows.length).toBeGreaterThan(1)
  })

  it('splits words longer than the available width', () => {
    const rows = createBlockComment('a'.repeat(30), { maxWidth: 40 }).split('\n').slice(2, -2)
    expect(rows.map((row) => row.slice(1, -1).trim()).join('')).toBe('a'.repeat(30))
    for (const row of rows) expect(row.length).toBeLessThanOrEqual(40)
  })

  it('leaves short text untouched', () => {
    expect(createBlockComment('Hi', { maxWidth: 80 })).toBe(createBlockComment('Hi'))
  })

  it('never makes the box narrower than the minimum width', () => {
    const rows = createBlockComment('Hello world', { maxWidth: 5 }).split('\n').slice(1, -1)
    for (const row of rows) expect(row.length).toBe(24)
  })
})
