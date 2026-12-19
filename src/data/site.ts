import type { HomeSection, SiteConfig, VersionSnapshot } from '../types'

export const homeSections: HomeSection[] = [
  { id: 'today', label: 'Today', column: 'left', visible: true },
  { id: 'favorites', label: 'Favorites', column: 'left', visible: true },
  { id: 'week', label: 'This week', column: 'center', visible: true },
  { id: 'homework', label: 'Homework', column: 'center', visible: true },
  { id: 'tests', label: 'Upcoming tests', column: 'center', visible: true },
  { id: 'nextMeet', label: 'Next meet', column: 'right', visible: true },
  { id: 'bestTimes', label: 'Best times', column: 'right', visible: true },
  { id: 'chart', label: '50 Free progression', column: 'right', visible: true },
]

/** Defaults Joey still owns: site name, accent, radius (see README). */
export const siteConfig: SiteConfig = {
  siteName: 'Home',
  accent: '#2684FF',
  radius: 12,
  iconStyle: 'bare',
  homeSections,
}

export const accentSwatches = ['#2684FF', '#3CC6A8', '#A28BFA', '#F07171', '#E8A33D', '#FFFFFF']

export const versionHistory: VersionSnapshot[] = [
  { id: 'v-5', label: 'Current', at: '2027-01-02T21:30:00', author: 'Joey', summary: 'Reordered favorites, Knowt pinned' },
  { id: 'v-4', label: 'Dec 28', at: '2026-12-28T15:12:00', author: 'Joey', summary: 'Added Claude link, hid chart on phone' },
  { id: 'v-3', label: 'Dec 19', at: '2026-12-19T09:15:00', author: 'Muse', summary: 'Updated 100 Free best after Tacky Sweater Showdown' },
  { id: 'v-2', label: 'Dec 12', at: '2026-12-12T11:40:00', author: 'Joey', summary: 'Accent blue, radius 12' },
  { id: 'v-1', label: 'Dec 5', at: '2026-12-05T19:02:00', author: 'Joey', summary: 'First layout' },
]
