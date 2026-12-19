import type { Link } from '../types'

/**
 * url: null means the address hasn't been set yet (shown as "Link not set").
 * Joey's own apps use their live GitHub Pages addresses.
 */
export const links: Link[] = [
  { id: 'schoology', name: 'Schoology', url: 'https://app.schoology.com', category: 'School', icon: 'schoology', scale: 1, favorite: true },
  { id: 'powerschool', name: 'PowerSchool', url: null, category: 'School', icon: 'powerschool', scale: 1, favorite: false },
  { id: 'lincgo', name: 'Lincgo', url: null, category: 'School', icon: 'lincgo', scale: 1, favorite: false },
  { id: 'knowt', name: 'Knowt', url: 'https://knowt.com', category: 'School', icon: 'knowt', scale: 1, favorite: true },
  { id: 'swimahead', name: 'Swim Ahead', url: null, category: 'Swim', icon: 'swimahead', scale: 1, favorite: true },
  { id: 'store', name: 'SwimRVA team store', url: null, category: 'Swim', icon: 'store', scale: 0.95, favorite: false },
  { id: 'daylight', name: 'Daylight', url: 'https://joeynatale28-source.github.io/daylight/', category: 'Apps', icon: 'daylight', scale: 1.05, favorite: true },
  { id: 'letter', name: 'Letter', url: 'https://joeynatale28-source.github.io/letter/', category: 'Apps', icon: 'letter', scale: 0.95, favorite: true },
  { id: 'shelf', name: 'Shelf', url: 'https://joeynatale28-source.github.io/shelf/', category: 'Apps', icon: 'shelf', scale: 0.95, favorite: false },
  { id: 'drive', name: 'Drive', url: null, category: 'Apps', icon: 'drive', scale: 1, favorite: false, comingSoon: true },
  { id: 'github', name: 'GitHub', url: 'https://github.com/joeynatale28-source', category: 'Dev', icon: 'github', scale: 1, favorite: true },
]

export const categories = ['School', 'Swim', 'Apps', 'Dev'] as const
