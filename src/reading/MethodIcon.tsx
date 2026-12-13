import type { ReactNode } from 'react'

// Solid pictograms on a 24-unit grid. Counterforms remain transparent at every size.
const dot = (cx: number, cy: number, r: number) => <circle cx={cx} cy={cy} r={r} />
const box = (x: number, y: number, width: number, height: number, rx = 1) => (
  <rect x={x} y={y} width={width} height={height} rx={rx} />
)
const cut = (d: string) => <path d={d} fillRule="evenodd" />
const spokes = (count: number, shape: ReactNode) =>
  Array.from({ length: count }, (_, n) => (
    <g key={n} transform={'rotate(' + (360 * n) / count + ' 12 12)'}>
      {shape}
    </g>
  ))
const person = (
  <>
    {dot(12, 7, 4.5)}
    <path d="M3 22v-2a9 7 0 0 1 18 0v2Z" />
  </>
)
const seed = <path d="M2 15C0 5 13 5 22 2c-1 12-3 21-16 18l11-12L4 18l-2 4-2-1 2-6Z" />
const wheel = (
  <>
    {dot(12, 12, 3.1)}
    {spokes(6, <path d="M11 9V2h2v7Z" />)}
  </>
)
const bubble = <path d="M2 4Q2 2 4 2h12q2 0 2 2v7q0 2-2 2H9l-5 4v-4q-2 0-2-2Z" />
const frame = cut('M2 2h20v20H2Z M5 5v14h14V5Z')
const heart = <path d="M12 21C10 19 1 13 1 8a6 6 0 0 1 11-3A6 6 0 0 1 23 8C23 13 14 19 12 21Z" />
const cube = <path d="M12 1 22 6 12 11 2 6ZM2 8l9 4.6v10L2 18ZM22 8l-9 4.6v10L22 18Z" />
const spark = <path d="M12 1Q13 11 23 12Q13 13 12 23Q11 13 1 12Q11 11 12 1" />
const check = <path d="M1 12l3-3 5 5L20 3l3 3L9 20Z" />
const glyphs: Record<string, ReactNode> = {
  // Project schedule, reasoning, cycle, linear and circular models of innovation.
  '01-01': (
    <>
      {cut('M2 4h20v18H2ZM5 9v10h14V9Z')}
      {box(5, 1, 3, 6)}
      {box(16, 1, 3, 6)}
      <path d="M6 14l2-2 3 3 5-5 2 2-7 6Z" />
    </>
  ),
  '02-01': (
    <>
      {dot(5, 5, 3.6)}
      {box(1.5, 15, 7, 7)}
      <path d="M10 4h4v6h2V7l7 5-7 5v-3h-2v6h-4v-3h1V7h-1Z" />
    </>
  ),
  '02-02': <>{spokes(2, <path d="M2 11A10 10 0 0 1 18 4l3-3v9h-9l3.4-3.4A6 6 0 0 0 6 11Z" />)}</>,
  '02-03': <path d="M1 5h5l5 7-5 7H1l5-7ZM9 5h4l5 7-5 7H9l5-7ZM16 5h3l5 7-5 7h-3l5-7Z" />,
  '02-04': (
    <>
      {spokes(4, <path d="M4 5A11 11 0 0 1 15 1.5L12 5A7 7 0 0 0 7 8Z" />)}
      <g transform="translate(6 6) scale(.5)">{cube}</g>
    </>
  ),
  '02-05': cut('M5 12A8 8 0 1 1 19 12l-3 5H8ZM13 3 8 10h3v5l5-7h-3ZM8 19h8l-2 4h-4Z'),
  '02-06': (
    <>
      {cut('M1 12Q12-5 23 12Q12 29 1 12ZM12 6.8a5.2 5.2 0 1 0 .1 0Z')}
      {dot(12, 12, 3)}
    </>
  ),
  '02-07': heart,
  '02-08': cut('M2 2h11l10 10-11 11L2 13ZM7 4.6a2.4 2.4 0 1 0 .1 0Z'),
  '02-09': (
    <>
      {dot(12, 4, 2)}
      <path d="M2 16a10 10 0 0 1 20 0ZM1 18h22l-3 3H4Z" />
    </>
  ),
  '02-10': <>{spokes(3, <path d="M5 8 9 1h5l3 5 2-1-1 7-6-3 2-1-3-5-3 7Z" />)}</>,
  '02-11': <path d="M12 1 16 8H8ZM7 10h10l2.5 4H4.5ZM3.5 16h17l3 6h-23Z" />,
  // User research, analysis and synthesis.
  '03-01': (
    <>
      {cut('M12 23S3 14 3 9a9 9 0 1 1 18 0c0 5-9 14-9 14ZM12 4a5 5 0 1 0 .1 0Z')}
      {dot(12, 9, 2.2)}
    </>
  ),
  '03-02': (
    <>
      {cut('M1 6h5l2-3h8l2 3h5v15H1ZM12 8a5.5 5.5 0 1 0 .1 0Z')}
      {dot(12, 13.5, 3.2)}
    </>
  ),
  '03-03': (
    <>
      {cut(
        'M1 18 4 5h6v5h4V5h6l3 13c-1 6-9 6-9-1h-4c0 7-8 7-9 1ZM6 14a2.7 2.7 0 1 0 .1 0ZM18 14a2.7 2.7 0 1 0 .1 0Z',
      )}
    </>
  ),
  '03-04': (
    <>
      {bubble}
      <path d="M20 8h3v11h-3v4l-5-4H9v-3h8q3 0 3-3Z" />
    </>
  ),
  '03-05': cut('M3 4h5V1h8v3h5v19H3ZM7 8v3h10V8ZM7 13v2h10v-2ZM7 17v2h7v-2Z'),
  '03-06': (
    <>
      <g transform="translate(4 5) scale(.66)">{person}</g>
      {dot(4, 7, 3)}
      {dot(20, 7, 3)}
      <path d="M1 19V14q1-3 6-2l-4 4v3ZM23 19V14q-1-3-6-2l4 4v3Z" />
    </>
  ),
  '03-07': (
    <>
      {dot(4, 6, 3.4)}
      {dot(20, 18, 3.4)}
      <path d="M9 4h8a5 5 0 0 1 0 10H7a1 1 0 0 0 0 2h8v4H7a5 5 0 0 1 0-10h10a1 1 0 0 0 0-2H9Z" />
    </>
  ),
  '03-08': (
    <>
      {dot(12, 12, 4)}
      {spokes(
        5,
        <>
          {dot(12, 3, 2.5)}
          {box(11, 4, 2, 6)}
        </>,
      )}
    </>
  ),
  '03-09': (
    <>
      {wheel}
      {spokes(6, <path d="M5 4.5Q8 1 11 1v5Q9 6 8 8Z" />)}
    </>
  ),
  '03-10': <path d="M1 17 9 9l4 4 5-6h-5V3h10v10h-3V9l-7 9-4-4-5 6Z" />,
  '03-11': (
    <>
      {box(8, 1, 8, 6)}
      <path d="M11 6h2v4h8v6h-3v-3h-5v3h-2v-3H6v3H3v-6h8Z" />
      {[1, 9, 17].map((x) => (
        <rect key={x} x={x} y="16" width="6" height="6" rx="1" />
      ))}
    </>
  ),
  '03-12': (
    <>
      {spokes(2, <path d="M1 11A11 11 0 0 1 18 3l2-2v7l-7-1 2-2A8 8 0 0 0 4 11Z" />)}
      <g transform="translate(6.3 6.5) scale(.49)">{seed}</g>
    </>
  ),
  '03-13': (
    <>
      {seed}
      <path d="m11 19 2-2 3 2 6-7 2 2-8 9Z" />
    </>
  ),
  '03-14': <path d="M10 23v-7Q1 16 1 7q8 0 9 5V8Q10 1 21 1q0 8-8 9v6q2-6 10-6-1 10-10 9v4Z" />,
  '03-15': <>{cut('M2 2h20v4L15 12l7 6v4H2v-4l7-6-7-6ZM6 6l6 5 6-5Z')}</>,
  '03-16': (
    <>
      {dot(13, 4, 3)}
      <path d="M2 10 9 6l8 3 4-3 2 3-6 4-4-2-2 4 5 2-2 6h-4l2-4-6-2 3-7-5 3Z" />
      <path d="M2 16h4l-2 4h4l-7 4 1-4H0Z" />
    </>
  ),
  // SWOT, search, growth, strategy types, competitive position, VRIO, five forces, positioning, curve.
  '03-17': (
    <>
      {box(2, 2, 9, 9)}
      {box(13, 13, 9, 9)}
      {cut('M13 2h9v9h-9ZM16 5v3h3V5ZM2 13h9v9H2ZM5 16v3h3v-3Z')}
    </>
  ),
  '03-18': (
    <>
      {cut('M10 1a9 9 0 1 0 .1 0ZM10 5a5 5 0 1 0 .1 0Z')}
      <path d="m14 17 3-3 7 7-3 3Z" />
      {dot(10, 10, 2)}
    </>
  ),
  '03-19': <path d="M2 3h7v8H2ZM2 13h7v8H2ZM11 14h9v7h-9ZM11 2h11v11l-4-4-5 4-3-3 5-4Z" />,
  '03-20': (
    <>
      {spokes(4, <path d="M7 6l5-6 5 6h-3v4h-4V6Z" />)}
      {dot(12, 12, 2.8)}
    </>
  ),
  '03-21': <path d="M1 20h6V10H1ZM9 20h6V2H9ZM17 20h6V6h-6Z" />,
  '03-22': <path d="M1 9 5 3h5L7 9Zm8 0 3-6 3 6Zm8 0-3-6h5l4 6ZM1 11h6l4 11Zm8 0h6l-3 11Zm8 0h6L13 22Z" />,
  '03-23': (
    <>
      {spokes(5, <path d="M10 1h4v4h2l-4 4-4-4h2Z" />)}
      {dot(12, 12, 3.4)}
    </>
  ),
  '03-24': (
    <>
      <path d="M3 1h2v18h18v3H2V1Z" />
      {dot(10, 12, 3.1)}
      {dot(18, 6, 4)}
      {dot(19, 15, 2)}
    </>
  ),
  '03-25': <path d="M1 19V7l6 6 6-8 5 6 5-8v8l-5 6-5-6-6 8Z" />,

  // Definition
  '04-01': (
    <>
      {box(1, 2, 9, 13)}
      {box(12, 2, 11, 6)}
      {box(1, 17, 9, 5)}
      <path d="M12 10h11v12H12Z M13 20h9l-3-6-2 3-1-1Z" fillRule="evenodd" />
    </>
  ),
  '04-02': person,
  '04-03': (
    <>
      {cut(
        'M1 3h22v18H1ZM4 6v2h3V6Zm6 0v2h4V6Zm7 0v2h3V6ZM4 16v2h3v-2Zm6 0v2h4v-2Zm7 0v2h3v-2ZM4 10v4h7v-4Zm9 0v4h7v-4Z',
      )}
    </>
  ),
  '04-04': <path d="M1 4q6-2 10 2v15q-5-3-10-2ZM23 4q-6-2-10 2v15q5-3 10-2Z" />,
  '04-05': (
    <>
      {spokes(4, <path d="M2 2h7v3H5v4H2Z" />)}
      {box(10, 6, 4, 8)}
      {dot(12, 17, 1.9)}
    </>
  ),
  '04-06': (
    <>
      {[3, 10, 17].map((y) => (
        <g key={y} transform={'translate(0 ' + y + ')'}>
          <path d="M1 3l2-2 2 2 3-4 2 2-5 6Z" />
          {box(12, 1, 11, 3)}
        </g>
      ))}
    </>
  ),
  '04-07': (
    <path d="M1 3h4v12H1ZM7 3h3v5H7Zm0 7h3v5H7ZM12 3h5v12h-5ZM19 3h4v12h-4ZM1 17h10v4H1Zm12 0h10v4H13Z" />
  ),
  '04-08': (
    <>
      {spokes(4, <path d="M3 10Q0 2 8 2q4 0 3 8Z" />)}
      {dot(12, 12, 2)}
    </>
  ),
  // Development
  '05-01': cut('M1 3h22l-8 14v5H9v-5ZM5 6l2 4 2-4ZM10 10l2 4 2-4-2-4ZM15 6l2 4 2-4Z'),
  '05-02': (
    <>
      {spokes(2, <path d="M4 7h6v4H4q-2 2 0 4h6v4H4C-2 18-2 8 4 7Z" transform="rotate(-40 12 12)" />)}
      <path d="M6 15 16 6l2 3-10 9Z" />
    </>
  ),
  '05-03': <path d="M2 3h7Q8 8 12 8t3-5h7v7q-6-1-6 3t6 3v6h-7q1-5-3-5t-3 5H2v-6q6 1 6-3t-6-3Z" />,
  '05-04': (
    <path d="M5 16C-1 16-2 7 5 6c1-7 13-7 14 0 7 1 6 10 0 10h-3l3-5h-6l2-4h-5l-4 9ZM11 13h5l-3 4h3l-8 7 2-5H7Z" />
  ),
  '05-05': (
    <>
      <path d="M1 3h13L9 8H5v10h10v-4l5-5v13H1Z" />
      <path d="m8 12 11-11 4 4L12 16l-5 1Z" />
    </>
  ),
  '05-06': (
    <>
      {[1, 9, 17].flatMap((x, i) =>
        [1, 9, 17].map((y, j) => (
          <g key={x + '-' + y}>{(i + j) % 3 === 1 ? dot(x + 3, y + 3, 3.2) : box(x + 1, y + 1, 4, 4, 0.5)}</g>
        )),
      )}
    </>
  ),
  '05-07': (
    <>
      {spokes(7, <path d="M11 1q5 1 4 3l-3 4-2-1Z" />)}
      {dot(12, 12, 4)}
    </>
  ),
  '05-08': cut(
    'M12 1a11 11 0 1 0 .1 0ZM7 9c0-7 11-7 11-1 0 4-4 4-4 7h-4c0-4 4-5 4-7 0-2-3-2-3 1ZM12 16a2 2 0 1 0 .1 0Z',
  ),
  '05-09': <path d="M1 19h5v-5h5V9h5V4h-4l6-4 6 5h-4v8h-5v5h-5v5H1Z" />,
  // Evaluation
  '06-01': (
    <>
      {cut('M1 2h22v16H1ZM4 5v10h16V5Z')}
      <path d="M8 7v12l4-3 4 7 4-2-4-7h5Z" />
    </>
  ),
  '06-02': (
    <>
      {cut('M3 1h18v22H3ZM6 4v14h12V4ZM10 19v2h4v-2Z')}
      <g transform="translate(6 5) scale(.5)">{check}</g>
    </>
  ),
  '06-03': <path d="m12 1 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z" />,
  '06-04': cut(
    'M12 1a11 11 0 1 0 .1 0ZM8 6.5a1.8 1.8 0 1 0 .1 0ZM16 6.5a1.8 1.8 0 1 0 .1 0ZM5 13q7 4 14 0c-1 8-13 8-14 0Z',
  ),
  '06-05': (
    <>
      {box(11, 1, 2, 22)}
      {box(2, 2, 9, 4)}
      {box(13, 7, 10, 4)}
      {box(6, 12, 5, 4)}
      {box(13, 17, 6, 4)}
    </>
  ),
  '06-06': (
    <>
      <g transform="scale(.63)">{seed}</g>
      <path d="M1 18h22v4H1ZM13 11h4v5h-4ZM19 5h4v11h-4Z" />
    </>
  ),
  '06-07': (
    <>
      {frame}
      <path d="M11 4h2v16h-2ZM4 11h16v2H4Z" />
      {dot(16, 8, 2.3)}
      {dot(8, 16, 1.6)}
    </>
  ),
  '06-08': (
    <>
      {bubble}
      <path d="M7 19h7v3H7ZM18 12h3v3h3v3h-3v3h-3v-3h-3v-3h3Z" />
    </>
  ),
  '06-09': <path d="M1 11h22v2H1ZM7 1l6 6H9v2H5V7H1Zm10 22-6-6h4v-2h4v2h4Z" />,
  '06-10': (
    <>
      <g transform="translate(5 -1) scale(.9)">{spark}</g>
      <path d="M1 14h3l4 5 5-3 2 3-8 4-6-5Z" />
    </>
  ),
  '06-11': <path d="M10 1h4v3h8v3h-2l4 9H14l4-9h-4v12h5v3H5v-3h5V7H6l4 9H0l4-9H2V4h8Z" />,
  '06-12': cut('M3 1h18v22H3ZM6 4v4h12V4ZM6 11v3h3v-3Zm5 0v3h2v-3Zm4 0v8h3v-8ZM6 16v3h3v-3Zm5 0v3h2v-3Z'),
  // Presentation
  '07-01': cut(
    'M2 2q10 4 20 0v9q0 8-10 12Q2 19 2 11ZM5 8q6 0 5 4-5 0-5-4Zm14 0q-6 0-5 4 5 0 5-4ZM7 15q5 2 10 0-5 8-10 0Z',
  ),
  '07-02': <path d="m1 23 2-7 12-12 5 5L8 21ZM17 2l2-2 5 5-2 2ZM12 22q1-6 7-5l4-3v5l-3 2Z" />,
  '07-03': cut('M1 22 22 1v21ZM9 19h10V9ZM2 3h3v7H2ZM7 3h4v3H7Z'),
  '07-04': cube,
  '07-05': cut('M2 4h15v16H2ZM7 8v8l6-4ZM19 9l5-4v14l-5-4Z'),
}

export function MethodIcon({ code }: { code: string }) {
  return (
    <svg className="method-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      {glyphs[code]}
    </svg>
  )
}
