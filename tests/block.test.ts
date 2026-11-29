import { describe, expect, it } from 'vitest'
import { createBlockComment } from '../src/core'
import v1Cases from './fixtures/v1-block.json'

describe('createBlockComment', () => {
  describe('matches v1 output', () => {
    // v1 joined lines with CRLF, but the browser textarea normalized them to LF
    // before copying, so LF is what users actually got.
    it.each(v1Cases)('$input $options', ({ input, options, output }) => {
      expect(createBlockComment(input, options)).toBe(output.replace(/\r\n/g, '\n'))
    })
  })

  it('returns an empty string for empty or whitespace-only text', () => {
    expect(createBlockComment('')).toBe('')
    expect(createBlockComment('   \n  ')).toBe('')
  })

  it('uses the given line break', () => {
    expect(createBlockComment('Hi', { lineBreak: '\r\n' })).toBe(
      ['/*', `|${'-'.repeat(22)}|`, `|${' '.repeat(10)}Hi${' '.repeat(10)}|`, `|${'-'.repeat(22)}|`, '*/'].join('\r\n'),
    )
  })

  it('keeps every row the same width', () => {
    const rows = createBlockComment('a\nabc\nabcdefg', { whiteLines: true }).split('\n').slice(1, -1)
    const widths = new Set(rows.map((row) => row.length))
    expect(widths.size).toBe(1)
  })
})
