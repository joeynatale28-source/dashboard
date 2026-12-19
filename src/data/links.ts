import type { Link, LinkGroup } from '../types'

/**
 * Placeholder URLs (example.com) are used wherever the real address isn't
 * confirmed yet. Links always open in a new tab and are never iframed.
 */
export const links: Link[] = [
  { id: 'l-schoology', title: 'Schoology', url: 'https://app.schoology.com', description: 'Classes and assignments', category: 'School', icon: 'schoology', iconScale: 1, favorite: true },
  { id: 'l-powerschool', title: 'PowerSchool', url: 'https://example.com/powerschool', description: 'Grades and attendance', category: 'School', icon: 'powerschool', iconScale: 1, favorite: false },
  { id: 'l-lincgo', title: 'Lincgo', url: 'https://example.com/lincgo', description: 'Required school tool', category: 'School', icon: 'lincgo', iconScale: 1, favorite: false },
  { id: 'l-knowt', title: 'Knowt', url: 'https://knowt.com', description: 'Flashcards and notes', category: 'School', icon: 'knowt', iconScale: 1, favorite: true },
  { id: 'l-swimahead', title: 'Swim Ahead', url: 'https://example.com/swim-ahead', description: 'Times, splits, analytics', category: 'Swim', icon: 'swimahead', iconScale: 1.05, favorite: true },
  { id: 'l-store', title: 'SwimRVA team store', url: 'https://example.com/swimrva-store', description: 'Caps, suits, team gear', category: 'Swim', icon: 'store', iconScale: 0.95, favorite: false },
  { id: 'l-daylight', title: 'Daylight', url: 'https://example.com/daylight', description: 'Calendar', category: 'Apps', icon: 'daylight', iconScale: 1, favorite: true },
  { id: 'l-letter', title: 'Letter', url: 'https://example.com/letter', description: 'Email', category: 'Apps', icon: 'letter', iconScale: 0.95, favorite: true },
  { id: 'l-shelf', title: 'Shelf', url: 'https://example.com/shelf', description: 'Drive and photos', category: 'Apps', icon: 'shelf', iconScale: 1, favorite: false },
  { id: 'l-drive', title: 'Drive', url: null, description: 'Coming soon', category: 'Apps', icon: 'drive', iconScale: 1, favorite: false, status: 'coming-soon' },
  { id: 'l-github', title: 'GitHub', url: 'https://github.com', description: 'Code and repos', category: 'Dev', icon: 'github', iconScale: 1, favorite: true },
  { id: 'l-claude', title: 'Claude', url: 'https://claude.ai', description: 'Building with Claude', category: 'Dev', icon: 'claude', iconScale: 1, favorite: false },
]

export const linkGroups: LinkGroup[] = [
  { category: 'School', description: 'Class tools', linkIds: ['l-schoology', 'l-powerschool', 'l-lincgo', 'l-knowt'] },
  { category: 'Swim', description: 'Team and times', linkIds: ['l-swimahead', 'l-store'] },
  { category: 'Apps', description: 'Things you built', linkIds: ['l-daylight', 'l-letter', 'l-shelf', 'l-drive'] },
  { category: 'Dev', description: 'Building', linkIds: ['l-github', 'l-claude'] },
]
