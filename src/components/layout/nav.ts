import { Bot, CalendarDays, GraduationCap, House, Link2, NotebookPen, Settings, SlidersHorizontal, Waves, type LucideIcon } from 'lucide-react'

export interface NavItem {
  to: string
  label: string
  icon: LucideIcon
  group: 'main' | 'manage'
}

export const navItems: NavItem[] = [
  { to: '/', label: 'Home', icon: House, group: 'main' },
  { to: '/school', label: 'School', icon: GraduationCap, group: 'main' },
  { to: '/swim', label: 'Swim', icon: Waves, group: 'main' },
  { to: '/study', label: 'Study', icon: NotebookPen, group: 'main' },
  { to: '/calendar', label: 'Calendar', icon: CalendarDays, group: 'main' },
  { to: '/links', label: 'Links', icon: Link2, group: 'main' },
  { to: '/assistant', label: 'Assistant', icon: Bot, group: 'manage' },
  { to: '/admin', label: 'Admin', icon: SlidersHorizontal, group: 'manage' },
  { to: '/settings', label: 'Settings', icon: Settings, group: 'manage' },
]

/** Phone bottom bar: four primary tabs + More. */
export const phoneTabs = ['/', '/school', '/swim', '/study']
