import {
  Calendar, Mail, HardDrive, GraduationCap, Waves, BookOpen, Globe, Music, Camera, NotebookPen, Pencil, Cloud, Heart, Star,
  Map, House, Terminal, Newspaper, Bookmark, Gamepad2, type LucideIcon,
} from 'lucide-react'
import type { IconName } from '../types'

export const iconMap: Record<IconName, LucideIcon> = {
  calendar: Calendar, mail: Mail, drive: HardDrive, school: GraduationCap, swim: Waves, study: BookOpen, globe: Globe,
  music: Music, camera: Camera, notes: NotebookPen, pencil: Pencil, cloud: Cloud, heart: Heart, star: Star, map: Map,
  home: House, terminal: Terminal, news: Newspaper, bookmark: Bookmark, games: Gamepad2,
}
export const pickerIcons = Object.keys(iconMap) as IconName[]

export function AppIcon({ name, size = 22 }: { name: IconName; size?: number }) {
  const I = iconMap[name]
  return <I size={size} strokeWidth={1.6} aria-hidden />
}
