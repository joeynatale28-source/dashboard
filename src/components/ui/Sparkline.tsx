/**
 * Hand-rolled SVG sparkline. `invert` flips the y-axis for swim times,
 * where lower is better and should read as "up".
 */
export function Sparkline({
  values,
  width = 64,
  height = 20,
  invert = false,
  className = '',
}: {
  values: number[]
  width?: number
  height?: number
  invert?: boolean
  className?: string
}) {
  if (values.length < 2) return <span className={className} style={{ width, height, display: 'inline-block' }} />
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const pad = 2
  const pts = values.map((v, i) => {
    const x = pad + (i / (values.length - 1)) * (width - pad * 2)
    const t = (v - min) / span
    const y = pad + (invert ? t : 1 - t) * (height - pad * 2)
    return [x, y] as const
  })
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  const [lx, ly] = pts[pts.length - 1]
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className={className} aria-hidden>
      <path d={d} fill="none" stroke="var(--text-faint)" strokeWidth="1.25" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={lx} cy={ly} r="2" fill="var(--accent)" />
    </svg>
  )
}
