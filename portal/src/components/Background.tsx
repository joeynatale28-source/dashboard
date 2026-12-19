import type { CSSProperties } from 'react'
import { pines, seasonById } from '../data/seasons'
import type { SeasonId } from '../types'

export function seasonStyle(id: SeasonId, scale = 1): CSSProperties {
  const s = seasonById(id)
  return {
    backgroundImage: [...s.layers, s.base].join(','),
    backgroundSize: [...s.sizes.map(z => z.split(' ').map(v => `${parseFloat(v) * scale}px`).join(' ')), 'auto'].join(','),
    backgroundColor: '#121212',
  }
}

export function Background({ season, light }: { season: SeasonId; light: boolean }) {
  const s = seasonById(season)
  if (light) return <div aria-hidden className="fixed inset-0 -z-10" style={{ background: 'var(--bg)' }} />
  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden" style={seasonStyle(season)}>
      {s.pines && (
        <div className="absolute inset-x-0 bottom-0 h-[180px]"
          style={{ backgroundImage: pines, backgroundRepeat: 'repeat-x', backgroundPosition: 'bottom', backgroundSize: '160px 120px',
            WebkitMaskImage: 'linear-gradient(to top,#000,transparent)', maskImage: 'linear-gradient(to top,#000,transparent)' }} />
      )}
    </div>
  )
}
