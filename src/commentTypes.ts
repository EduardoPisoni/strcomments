import { createBlockComment } from './core'

export type CommentTypeId = 'block' | 'table' | 'list'

export interface CommentType {
  id: CommentTypeId
  label: string
  /** Sample output shown on the type's card. */
  preview: string
  /** False while the type is still being built. */
  available: boolean
}

export const DEFAULT_TYPE: CommentTypeId = 'block'

export const COMMENT_TYPES: CommentType[] = [
  {
    id: 'block',
    label: 'Title Block',
    preview: createBlockComment('Section title'),
    available: true,
  },
  {
    id: 'table',
    label: 'Table',
    preview: [
      '------------------------',
      '-- AUTHOR:    Name',
      '-- DATE:      Date',
      '-- PURPOSE:   Text',
      '------------------------',
    ].join('\n'),
    available: false,
  },
  {
    id: 'list',
    label: 'List',
    preview: ['--', '-- AUTHOR', '--     Author Name', '--', '-- DATE', '--     Creation Date', '--'].join('\n'),
    available: false,
  },
]

export function isAvailableType(value: unknown): value is CommentTypeId {
  return COMMENT_TYPES.some((type) => type.id === value && type.available)
}
