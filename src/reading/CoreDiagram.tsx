import { useEffect, useRef } from 'react'

const cores = [
  { label: '人', x: 112, y: 116, hue: '#50d4ff' },
  { label: '商业', x: 199, y: 56, hue: '#ff9f59' },
  { label: '科技', x: 202, y: 160, hue: '#ac8fff' },
]

export function CoreDiagram({ home }: { home: () => void }) {
  const diagram = useRef<SVGSVGElement>(null)
  useEffect(() => {
    const svg = diagram.current!
    const surface = svg.parentElement!
    const groups = svg.querySelectorAll<SVGGElement>('.core')
    const lines = svg.querySelector('polygon')!
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let x = 0,
      y = 0,
      tx = 0,
      ty = 0
    function render() {
      x += (tx - x) * 0.125
      y += (ty - y) * 0.125
      const points = cores.map((core, i) => {
        const a = core.x + x * [18, 10, 13][i] + y * [2, -6, 6][i]
        const b = core.y + y * [16, 12, 10][i] + x * [-3, 5, -4][i]
        groups[i].setAttribute('transform', 'translate(' + a + ' ' + b + ')')
        groups[i]
          .querySelector('.halo')!
          .setAttribute(
            'opacity',
            String(
              0.63 + 0.36 * Math.max(0, 1 - Math.hypot(tx - (core.x - 160) / 110, ty - (core.y - 110) / 120)),
            ),
          )
        return a + ',' + b
      })
      lines.setAttribute('points', points.join(' '))
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.005 ? requestAnimationFrame(render) : 0
    }
    function follow(e: PointerEvent) {
      if (motion.matches) return
      const rect = surface.getBoundingClientRect()
      tx = (2 * (e.clientX - rect.x)) / rect.width - 1
      ty = (2 * (e.clientY - rect.y)) / rect.height - 1
      if (!frame) frame = requestAnimationFrame(render)
    }
    function reset() {
      tx = ty = 0
      if (!frame) frame = requestAnimationFrame(render)
    }
    surface.addEventListener('pointermove', follow)
    surface.addEventListener('pointerleave', reset)
    return () => {
      cancelAnimationFrame(frame)
      surface.removeEventListener('pointermove', follow)
      surface.removeEventListener('pointerleave', reset)
    }
  }, [])
  return (
    <button
      className="diagram"
      type="button"
      aria-label="代尔夫特设计指南首页 · 本书使用指南"
      title="本书使用指南"
      onClick={home}
    >
      <svg ref={diagram} viewBox="0 0 320 216" role="img" aria-label="人、商业、科技">
        <defs>
          <filter id="haze" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="13" />
          </filter>
          <filter id="bloom" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
          {cores.map(({ hue }, i) => (
            <radialGradient key={hue} id={'sphere' + i} cx=".5" cy=".5" r=".5" fx=".4" fy=".36">
              <stop stopColor="#fff" stopOpacity=".96" />
              <stop offset=".35" stopColor="#fafbff" stopOpacity=".72" />
              <stop offset=".63" stopColor={hue} stopOpacity=".85" />
              <stop offset=".83" stopColor={hue} stopOpacity=".53" />
              <stop offset="1" stopColor={hue} stopOpacity="0" />
            </radialGradient>
          ))}
        </defs>
        <polygon
          points={cores.map((c) => c.x + ',' + c.y).join(' ')}
          fill="none"
          stroke="#4b5167"
          strokeOpacity=".58"
          strokeWidth="1.45"
        />
        {cores.map(({ label, x, y, hue }, i) => (
          <g className="core" key={label} transform={'translate(' + x + ' ' + y + ')'}>
            <circle r="29" fill="white" filter="url(#bloom)" />
            <g className="halo" opacity=".6">
              <circle r="42" fill={hue} filter="url(#haze)" />
              <circle r="36" fill={hue} filter="url(#bloom)" />
            </g>
            <circle r="46" fill={'url(#sphere' + i + ')'} filter="url(#bloom)" />
            <text y="5.5" textAnchor="middle" fill="#222633" fontSize="15.5">
              {label}
            </text>
          </g>
        ))}
      </svg>
    </button>
  )
}
