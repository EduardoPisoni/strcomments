// Remembers the user's formatting options in this browser. Storage can be
// unavailable (private mode, blocked site data), so every access is guarded
// and the app falls back to defaults.

import { DEFAULT_STYLE, isCommentStyleId, type CommentStyleId } from './core'

export interface Preferences {
  style: CommentStyleId
  /** Null means no width limit. */
  maxWidth: number | null
  uppercase: boolean
  whiteLines: boolean
}

const KEY = 'strcomments:preferences'

export const DEFAULT_PREFERENCES: Preferences = {
  style: DEFAULT_STYLE,
  maxWidth: 80,
  uppercase: false,
  whiteLines: false,
}

export function loadPreferences(): Preferences {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '{}')
    return {
      style: isCommentStyleId(saved.style) ? saved.style : DEFAULT_PREFERENCES.style,
      maxWidth:
        saved.maxWidth === null || (Number.isInteger(saved.maxWidth) && saved.maxWidth > 0)
          ? saved.maxWidth
          : DEFAULT_PREFERENCES.maxWidth,
      uppercase: typeof saved.uppercase === 'boolean' ? saved.uppercase : DEFAULT_PREFERENCES.uppercase,
      whiteLines: typeof saved.whiteLines === 'boolean' ? saved.whiteLines : DEFAULT_PREFERENCES.whiteLines,
    }
  } catch {
    return { ...DEFAULT_PREFERENCES }
  }
}

export function savePreferences(preferences: Preferences): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(preferences))
  } catch {
    // Not saved; the options still work for this visit.
  }
}
