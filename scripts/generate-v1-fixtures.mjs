// Runs the v1 Title Block generator (old/scripts.js) with a stub DOM and saves
// its output as fixtures, so the v2 core can be tested against real v1 behavior.
//
// Usage: npm run fixtures:v1

import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const root = new URL('..', import.meta.url)
const v1Source = readFileSync(new URL('old/scripts.js', root), 'utf8')
const outFile = fileURLToPath(new URL('tests/fixtures/v1-block.json', root))

const inputs = [
  'Section title',
  'Hi',
  'A',
  'Hello',
  'Even',
  'Odd!!',
  'Hi\nHello',
  'Exemple of Title\nMuch lines as you want',
  '   padded with spaces   ',
  'first\n\nthird',
  'windows\r\nline breaks',
  'açúcar e café',
  'SELECT * FROM users WHERE id = 1',
  'A much longer title line that is quite a bit wider than the others\nshort',
]

const optionSets = [
  { uppercase: false, whiteLines: false },
  { uppercase: true, whiteLines: false },
  { uppercase: false, whiteLines: true },
  { uppercase: true, whiteLines: true },
]

async function runV1(input, { uppercase, whiteLines }) {
  const elements = {
    '#write': { value: input },
    '#display': { value: '' },
    '#toUpperCase:checked': uppercase ? {} : null,
    '#checkWhiteLines:checked': whiteLines ? {} : null,
  }
  const context = vm.createContext({
    document: { querySelector: (selector) => elements[selector] ?? null },
    navigator: {},
    console: { log() {} },
  })
  vm.runInContext(v1Source, context)
  vm.runInContext('updateUpperCase(); updateWhiteLines()', context)
  await vm.runInContext('createBlockComment()', context)
  return elements['#display'].value
}

const cases = []
for (const input of inputs) {
  for (const options of optionSets) {
    cases.push({ input, options, output: await runV1(input, options) })
  }
}

writeFileSync(outFile, JSON.stringify(cases, null, 2) + '\n')
console.log(`Wrote ${cases.length} cases to ${outFile}`)
