export type IconName =
  | 'calendar' | 'mail' | 'drive' | 'school' | 'swim' | 'study' | 'globe' | 'music' | 'camera'
  | 'notes' | 'pencil' | 'cloud' | 'heart' | 'star' | 'map' | 'home' | 'terminal' | 'news' | 'bookmark' | 'games'

export type TileKind = 'calendar' | 'mail' | 'drive' | 'school' | 'swim' | 'study' | 'custom'
export type SeasonId = 'christmas' | 'winter' | 'spring' | 'summer' | 'fall' | 'plain'

export interface TileConfig {
  id: string
  kind: TileKind
  name: string       // display name shown on the tile
  appName: string    // the app behind it (Daylight, Letter, Shelf...)
  href: string
  icon: IconName
  pinned: boolean
  previewOn: boolean
}

export interface PortalConfig {
  portalName: string
  wordmark: string
  season: SeasonId
  tiles: TileConfig[]
  today: { showToday: boolean; showDue: boolean; showSwim: boolean; rows: number }
  welcome: string | null // null = Muse's generated message
}

export interface Settings {
  name: string
  theme: 'dark' | 'light'
  accent: boolean
  reducedMotion: boolean
}

export interface MailMessage { id: string; from: string; subject: string; preview: string; minutesAgo: number; unread: boolean }
export interface CalEvent { id: string; title: string; startMin: number; endMin: number; place?: string }
export interface DriveFile { id: string; name: string; minutesAgo: number; type: 'doc' | 'slides' | 'sheet' | 'pdf' | 'image' }
export interface DriveFolder { id: string; name: string; hue: number }
export interface Assignment {
  id: string; course: string; title: string; kind: 'homework' | 'quiz' | 'test'
  status: 'Not started' | 'In progress' | 'Finished'
  due: { schoolDays: number } | { onDay: 1 | 2 }
}
