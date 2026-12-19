import type { DriveFile, DriveFolder } from '../types'
export const driveFiles: DriveFile[] = [
  { id: 'winter-splash-heat-sheet', name: 'Winter Splash heat sheet.pdf', minutesAgo: 140, type: 'pdf' },
  { id: 'density-lab-draft', name: 'Density lab write-up', minutesAgo: 60 * 20, type: 'doc' },
  { id: 'spanish-unit-3', name: 'Spanish vocabulary, unit 3', minutesAgo: 60 * 24 * 2, type: 'sheet' },
  { id: 'value-study', name: 'Value study sketch.jpg', minutesAgo: 60 * 24 * 4, type: 'image' },
  { id: 'econ-review', name: 'Supply and demand review', minutesAgo: 60 * 24 * 6, type: 'slides' },
]
export const driveFolders: DriveFolder[] = [
  { id: 'school', name: 'School', hue: 215 },
  { id: 'swim', name: 'Swim', hue: 190 },
  { id: 'art', name: 'Art', hue: 20 },
  { id: 'photos', name: 'Photos', hue: 330 },
]
