import type { CalEvent } from '../types'
const h = (hh: number, mm = 0) => hh * 60 + mm
export const weekendEvents: CalEvent[] = [
  { id: 'wrap-gifts', title: 'Wrap gifts', startMin: h(10), endMin: h(11) },
  { id: 'haircut', title: 'Haircut', startMin: h(13, 30), endMin: h(14, 15), place: 'Short Pump' },
  { id: 'family-dinner', title: 'Family dinner', startMin: h(17, 30), endMin: h(19) },
  { id: 'holiday-lights', title: 'Holiday lights drive', startMin: h(19, 30), endMin: h(21) },
]
export const weekdayEvents: CalEvent[] = [
  { id: 'orthodontist', title: 'Orthodontist', startMin: h(16, 15), endMin: h(17), place: 'West Broad' },
  { id: 'library-pickup', title: 'Library hold pickup', startMin: h(17, 15), endMin: h(17, 45) },
  { id: 'family-dinner-wk', title: 'Dinner', startMin: h(18), endMin: h(18, 40) },
]
