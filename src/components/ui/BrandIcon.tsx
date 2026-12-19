import type { ReactNode } from 'react'
import { siGithub, siGoogledrive } from 'simple-icons'

/**
 * White monochrome brand marks at one optical size (haunt.gg treatment).
 * Everything renders with currentColor.
 * - Simple Icons (CC0): GitHub, Google Drive.
 * - PowerSchool: selfh.st icon set (light variant), recolored to currentColor.
 * - Daylight and Shelf: redrawn from their own app marks (sun arc, folder).
 * - Letter, Swim Ahead, team store: simple solid glyphs in the same style.
 * - Schoology, Knowt, Lincgo: no monochrome mark is published anywhere
 *   reachable, so they use neutral solid glyphs (cap, cards, link) until
 *   official marks are added here.
 */
type Glyph = { title: string; viewBox?: string; body: () => ReactNode }

const si = (i: { title: string; path: string }): Glyph => ({ title: i.title, body: () => <path d={i.path} /> })

export const brandIcons: Record<string, Glyph> = {
  github: si(siGithub),
  drive: si(siGoogledrive),
  powerschool: {
    title: 'PowerSchool',
    viewBox: '0 0 512 512',
    body: () => (
      <><path d="M184.5 0c-5.9 0-10.6 4.7-10.6 10.4v480.7h-33.8V10.5c0-5.8-4.7-10.4-10.6-10.4H74.6C68.8 0 64 4.7 64 10.5v491.1c0 5.8 4.8 10.4 10.6 10.4c5.9 0 10.6-4.7 10.6-10.4V20.9h33.6v480.7c0 5.8 4.8 10.4 10.6 10.4h55c5.9 0 10.6-4.7 10.6-10.4V20.9h40.5c112.6 0 191.2 67.5 191.2 164.1c0 93-73.7 158.9-180.6 163v-31.4c82.7-4.3 141.6-58.4 141.6-132c0-77.8-62.6-132.2-152.2-132.2c-2.8 0-5.5 1.1-7.5 3.1s-3.1 4.6-3.1 7.4l.1 54.5c0 5.8 4.8 10.4 10.6 10.4c33.6 0 67.6 17.6 67.6 56.8c0 33.4-27.8 56.8-67.6 56.8c-5.9 0-10.6 4.7-10.6 10.4c0 5.8 4.8 10.4 10.6 10.4c51.4 0 88.8-32.7 88.8-77.7c0-42.6-31.6-73.2-78.2-77.2V73.5c71.4 4 120.3 48.5 120.3 111c0 65.5-53.8 111.3-130.9 111.3c-5.9 0-10.6 4.7-10.6 10.4v52.2c0 5.8 4.8 10.4 10.6 10.4C358.7 369.1 448 291.7 448 185C448 76.1 360.6 0 235.6 0z" /></>
    ),
  },
  daylight: {
    title: 'Daylight',
    body: () => (
      <>
        <path d="M5 15.5a7 7 0 0 1 14 0Z" />
        <rect x="1.5" y="17.25" width="21" height="1.9" rx="0.95" />
      </>
    ),
  },
  shelf: {
    title: 'Shelf',
    body: () => <path d="M2.5 7.2A2.7 2.7 0 0 1 5.2 4.5h4.1c.7 0 1.3.3 1.8.8l1.3 1.4h6.4a2.7 2.7 0 0 1 2.7 2.7v8.4a2.7 2.7 0 0 1-2.7 2.7H5.2a2.7 2.7 0 0 1-2.7-2.7Z" />,
  },
  letter: {
    title: 'Letter',
    body: () => (
      <path
        fillRule="evenodd"
        d="M5 4.5h14a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3Zm.8 3.1a1 1 0 0 0-1.1 1.6l6.1 4.4a2 2 0 0 0 2.4 0l6.1-4.4a1 1 0 1 0-1.2-1.6L12 12l-6.2-4.4Z"
      />
    ),
  },
  swimahead: {
    title: 'Swim Ahead',
    body: () => (
      <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
        <path d="M2 9.5c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2" />
        <path d="M2 16.5c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2" />
      </g>
    ),
  },
  store: {
    title: 'Team store',
    body: () => (
      <path fillRule="evenodd" d="M8 7V6a4 4 0 1 1 8 0v1h2.6a1.5 1.5 0 0 1 1.5 1.4l.8 11.5A2 2 0 0 1 18.9 22H5.1a2 2 0 0 1-2-2.1l.8-11.5A1.5 1.5 0 0 1 5.4 7H8Zm2 0h4V6a2 2 0 1 0-4 0v1Z" />
    ),
  },
  schoology: {
    title: 'Schoology',
    body: () => (
      <>
        <path d="M12 3.2 1.5 8.4 12 13.6l10.5-5.2Z" />
        <path d="M5.5 11.9v4.3c0 1.7 2.9 3.6 6.5 3.6s6.5-1.9 6.5-3.6v-4.3L12 15.1Z" />
      </>
    ),
  },
  knowt: {
    title: 'Knowt',
    body: () => (
      <>
        <rect x="6.5" y="2.5" width="15" height="12" rx="2.6" opacity="0.55" />
        <rect x="2.5" y="7.5" width="15" height="13" rx="2.6" />
      </>
    ),
  },
  lincgo: {
    title: 'Lincgo',
    body: () => (
      <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
        <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1" />
        <path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" />
      </g>
    ),
  },
}

export const iconKeys = Object.keys(brandIcons)

export function BrandIcon({ icon, size = 22, scale = 1 }: { icon: string; size?: number; scale?: number }) {
  const g = brandIcons[icon] ?? brandIcons.lincgo
  const s = size * scale
  return (
    <svg role="img" aria-label={g.title} viewBox={g.viewBox ?? '0 0 24 24'} width={s} height={s} fill="currentColor" className="shrink-0">
      {g.body()}
    </svg>
  )
}

/** Neutral tile holding a white icon, for link grids. */
export function IconTile({ icon, scale = 1, size = 52 }: { icon: string; scale?: number; size?: number }) {
  return (
    <span
      className="inline-grid shrink-0 place-items-center text-ink"
      style={{ width: size, height: size, borderRadius: 14, background: 'var(--tile)', border: '1px solid var(--line)' }}
    >
      <BrandIcon icon={icon} size={size * 0.46} scale={scale} />
    </span>
  )
}
