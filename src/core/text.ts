/** Splits text into lines (accepting LF and CRLF) and trims each one. */
export function splitLines(text: string): string[] {
  return text.split(/\r?\n/).map((line) => line.trim())
}
