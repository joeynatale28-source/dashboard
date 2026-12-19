import type { PortalConfig, Settings, TileConfig } from '../types'

export const defaultTiles: TileConfig[] = [
  { id: 'calendar', kind: 'calendar', name: 'Calendar', appName: 'Daylight', href: 'https://calendar.joeynatale.com', icon: 'calendar', pinned: true, previewOn: true },
  { id: 'mail', kind: 'mail', name: 'Mail', appName: 'Letter', href: 'https://mail.joeynatale.com', icon: 'mail', pinned: true, previewOn: true },
  { id: 'drive', kind: 'drive', name: 'Drive', appName: 'Shelf', href: 'https://drive.joeynatale.com', icon: 'drive', pinned: true, previewOn: true },
  { id: 'school', kind: 'school', name: 'School', appName: 'School', href: 'https://school.joeynatale.com', icon: 'school', pinned: false, previewOn: false },
  { id: 'swim', kind: 'swim', name: 'Swim', appName: 'Swim', href: 'https://swim.joeynatale.com', icon: 'swim', pinned: false, previewOn: false },
  { id: 'study', kind: 'study', name: 'Study', appName: 'Study', href: 'https://study.joeynatale.com', icon: 'study', pinned: false, previewOn: false },
]
export const defaultPortal: PortalConfig = {
  portalName: 'joeynatale.com', wordmark: 'joeynatale', season: 'christmas',
  tiles: defaultTiles,
  today: { showToday: true, showDue: true, showSwim: true, rows: 5 },
  welcome: null,
}
export const defaultSettings: Settings = { name: 'Joey', theme: 'dark', accent: true, reducedMotion: false }
