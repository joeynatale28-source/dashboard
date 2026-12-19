import type { LinkItem } from '../types'

/** url null = address not confirmed yet; the row shows the name without a link. */
export const links: LinkItem[] = [
  { id: 'schoology', name: 'Schoology', url: 'https://app.schoology.com', icon: 'schoology' },
  { id: 'powerschool', name: 'PowerSchool', url: null, icon: 'powerschool' },
  { id: 'lincgo', name: 'Lincgo', url: null, icon: 'lincgo' },
  { id: 'knowt', name: 'Knowt', url: 'https://knowt.com', icon: 'knowt' },
  { id: 'daylight', name: 'Daylight', url: 'https://joeynatale28-source.github.io/daylight/', icon: 'daylight' },
  { id: 'letter', name: 'Letter', url: 'https://joeynatale28-source.github.io/letter/', icon: 'letter' },
  { id: 'shelf', name: 'Shelf', url: 'https://joeynatale28-source.github.io/shelf/', icon: 'shelf' },
  { id: 'github', name: 'GitHub', url: 'https://github.com/joeynatale28-source', icon: 'github' },
]
