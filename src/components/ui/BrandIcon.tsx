import { useId, type ReactNode } from 'react'
import {
  siClaude,
  siDuolingo,
  siFigma,
  siGithub,
  siGmail,
  siGooglecalendar,
  siGoogleclassroom,
  siGoogledrive,
  siKhanacademy,
  siNotion,
  siQuizlet,
  siSpotify,
  siYoutube,
} from 'simple-icons'
import { usePreview } from '../../state/PreviewState'

/**
 * Monochrome brand marks, all rendered with currentColor at one size.
 * Simple Icons (CC0) where the brand exists there. Brands Simple Icons
 * doesn't carry (Schoology, PowerSchool, Lincgo, Knowt) and Joey's own apps
 * use simple solid glyphs drawn here in the same filled style. Swap in
 * official marks later (homarr-labs/dashboard-icons) without touching callers.
 */

type Glyph = { title: string; render: () => ReactNode }

const si = (icon: { title: string; path: string }): Glyph => ({
  title: icon.title,
  render: () => <path d={icon.path} />,
})

function Monogram({ letter, shape }: { letter: string; shape: 'circle' | 'square' }) {
  const id = useId().replace(/:/g, '')
  return (
    <>
      <defs>
        <mask id={id}>
          <rect width="24" height="24" fill="#fff" />
          <text
            x="12"
            y="16.6"
            textAnchor="middle"
            fontSize="13.5"
            fontWeight="700"
            fontFamily="Inter Variable, ui-sans-serif, system-ui, sans-serif"
            fill="#000"
          >
            {letter}
          </text>
        </mask>
      </defs>
      {shape === 'circle' ? (
        <circle cx="12" cy="12" r="11" mask={`url(#${id})`} />
      ) : (
        <rect x="1.5" y="1.5" width="21" height="21" rx="5.5" mask={`url(#${id})`} />
      )}
    </>
  )
}

const monogram = (title: string, letter: string, shape: 'circle' | 'square'): Glyph => ({
  title,
  render: () => <Monogram letter={letter} shape={shape} />,
})

export const brandIcons: Record<string, Glyph> = {
  schoology: monogram('Schoology', 'S', 'circle'),
  powerschool: monogram('PowerSchool', 'P', 'square'),
  lincgo: monogram('Lincgo', 'L', 'square'),
  knowt: monogram('Knowt', 'K', 'circle'),
  daylight: {
    title: 'Daylight',
    render: () => (
      <>
        <circle cx="12" cy="12" r="5" />
        {Array.from({ length: 8 }).map((_, i) => (
          <rect key={i} x="11" y="0.8" width="2" height="4.2" rx="1" transform={`rotate(${i * 45} 12 12)`} />
        ))}
      </>
    ),
  },
  letter: {
    title: 'Letter',
    render: () => (
      <path
        fillRule="evenodd"
        d="M5 4h14a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Zm.9 3.2a1 1 0 0 0-1.2 1.6l6.1 4.6a2 2 0 0 0 2.4 0l6.1-4.6a1 1 0 0 0-1.2-1.6L12 11.8 5.9 7.2Z"
      />
    ),
  },
  shelf: {
    title: 'Shelf',
    render: () => (
      <>
        <rect x="2" y="19" width="20" height="2.4" rx="1.2" />
        <rect x="3.5" y="5" width="3.6" height="13" rx="1" />
        <rect x="8.2" y="3" width="3.6" height="15" rx="1" />
        <rect x="13.4" y="6.4" width="3.6" height="11.6" rx="1" transform="rotate(-12 15.2 12.2)" />
      </>
    ),
  },
  swimahead: {
    title: 'Swim Ahead',
    render: () => (
      <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
        <path d="M2 9.5c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2" />
        <path d="M2 16.5c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2" />
      </g>
    ),
  },
  store: {
    title: 'Team store',
    render: () => (
      <path
        fillRule="evenodd"
        d="M8 7V6a4 4 0 1 1 8 0v1h2.6a1.5 1.5 0 0 1 1.5 1.4l.8 11.5A2 2 0 0 1 18.9 22H5.1a2 2 0 0 1-2-2.1l.8-11.5A1.5 1.5 0 0 1 5.4 7H8Zm2 0h4V6a2 2 0 1 0-4 0v1Z"
      />
    ),
  },
  drive: si(siGoogledrive),
  github: si(siGithub),
  claude: si(siClaude),
  googlecalendar: si(siGooglecalendar),
  gmail: si(siGmail),
  classroom: si(siGoogleclassroom),
  quizlet: si(siQuizlet),
  khan: si(siKhanacademy),
  duolingo: si(siDuolingo),
  notion: si(siNotion),
  figma: si(siFigma),
  youtube: si(siYoutube),
  spotify: si(siSpotify),
}

export const brandIconKeys = Object.keys(brandIcons)

interface Props {
  icon: string
  size?: number
  scale?: number
  className?: string
  /** Force tile/bare; defaults to the site's icon style. */
  variant?: 'bare' | 'tile'
}

export function BrandIcon({ icon, size = 20, scale = 1, className = '', variant }: Props) {
  const { site } = usePreview()
  const glyph = brandIcons[icon] ?? brandIcons.lincgo
  const style = variant ?? site.iconStyle
  const inner = size * scale
  const svg = (
    <svg
      role="img"
      aria-label={glyph.title}
      viewBox="0 0 24 24"
      width={inner}
      height={inner}
      fill="currentColor"
      className="shrink-0"
    >
      {glyph.render()}
    </svg>
  )
  if (style === 'tile') {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-inner border border-line-strong bg-raised text-fg ${className}`}
        style={{ width: size * 1.9, height: size * 1.9 }}
      >
        {svg}
      </span>
    )
  }
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center text-fg ${className}`}
      style={{ width: size, height: size }}
    >
      {svg}
    </span>
  )
}
