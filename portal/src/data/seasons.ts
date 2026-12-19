import type { SeasonId } from '../types'

const svg = (w: number, h: number, body: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'>${body}</svg>`)}")`

const dots = (pts: [number, number, number, number][], fill = '#fff') =>
  pts.map(([x, y, r, o]) => `<circle cx='${x}' cy='${y}' r='${r}' fill='${fill}' fill-opacity='${Math.min(o * 1.8, .3)}'/>`).join('')

const snowA = svg(260, 260, dots([[18, 30, 1.4, .1], [74, 140, 1, .07], [120, 60, 1.8, .09], [190, 22, 1, .08], [230, 110, 1.4, .1], [160, 200, 1.1, .07], [40, 220, 1.6, .09], [100, 240, .9, .06], [245, 245, 1.2, .08]]))
const snowB = svg(380, 380, dots([[60, 90, 1.2, .07], [210, 40, 1.6, .08], [330, 160, 1, .06], [150, 300, 1.4, .07], [20, 350, .9, .05], [290, 340, 1.5, .08]]))
const petals = svg(300, 300, `<ellipse cx='40' cy='60' rx='3' ry='1.6' fill='#fff' fill-opacity='.05' transform='rotate(30 40 60)'/><ellipse cx='180' cy='120' rx='3' ry='1.6' fill='#fff' fill-opacity='.045' transform='rotate(-20 180 120)'/><ellipse cx='110' cy='250' rx='3' ry='1.6' fill='#fff' fill-opacity='.05' transform='rotate(60 110 250)'/><ellipse cx='250' cy='230' rx='3' ry='1.6' fill='#fff' fill-opacity='.04' transform='rotate(10 250 230)'/>`)
const leaves = svg(320, 320, `<path d='M40 70 q10 -16 22 0 q-10 16 -22 0z' fill='#fff' fill-opacity='.045'/><path d='M200 40 q10 -16 22 0 q-10 16 -22 0z' fill='#fff' fill-opacity='.04' transform='rotate(40 210 40)'/><path d='M130 210 q10 -16 22 0 q-10 16 -22 0z' fill='#fff' fill-opacity='.045' transform='rotate(-30 140 210)'/><path d='M270 270 q10 -16 22 0 q-10 16 -22 0z' fill='#fff' fill-opacity='.04'/>`)
const sun = svg(240, 240, dots([[30, 40, 1, .06], [120, 120, 1, .06], [210, 200, 1, .06], [60, 190, 1, .05], [190, 50, 1, .05]]))
export const pines = svg(160, 120, `<g fill='#fff' fill-opacity='.045'><path d='M40 20 L62 62 H48 L68 98 H12 L32 62 H18z'/><path d='M120 40 L138 74 H127 L143 104 H97 L113 74 H102z'/></g>`)

export interface Season { id: SeasonId; label: string; base: string; layers: string[]; sizes: string[]; pines?: boolean }

export const seasons: Season[] = [
  { id: 'christmas', label: 'Christmas', base: 'linear-gradient(180deg,#0a1c14 0%,#0f2219 45%,#131a16 100%)', layers: [snowA, snowB], sizes: ['260px 260px', '380px 380px'], pines: true },
  { id: 'winter', label: 'Winter', base: 'linear-gradient(180deg,#0d141d 0%,#12171d 60%,#121417 100%)', layers: [snowB], sizes: ['380px 380px'] },
  { id: 'spring', label: 'Spring', base: 'linear-gradient(180deg,#101a12 0%,#141a15 100%)', layers: [petals], sizes: ['300px 300px'] },
  { id: 'summer', label: 'Summer', base: 'linear-gradient(180deg,#1b170d 0%,#15130f 100%)', layers: [sun], sizes: ['240px 240px'] },
  { id: 'fall', label: 'Fall', base: 'linear-gradient(180deg,#1d140e 0%,#16120f 100%)', layers: [leaves], sizes: ['320px 320px'] },
  { id: 'plain', label: 'Plain dark', base: '#121212', layers: [], sizes: [] },
]
export const seasonById = (id: SeasonId) => seasons.find(s => s.id === id) ?? seasons[0]
