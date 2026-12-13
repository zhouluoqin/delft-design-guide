import { useEffect, useRef, useState, type PointerEvent, type CSSProperties } from 'react'
import type { Chapter, Reading } from './Notebook'
import { MethodIcon } from './MethodIcon'

export type Origin = { x: number; y: number; width: number }

export function center(el: Element) {
  const rect = el.getBoundingClientRect()
  return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2, width: rect.width }
}

// Keep names and their abbreviations intact on the enlarged card.
function previewLines(title: string) {
  return title.split(/(\([A-Za-z0-9]+\)|与)/).filter(Boolean)
}

export function CardFace({ item, preview = false }: { item: Reading; preview?: boolean }) {
  return (
    <span aria-hidden="true" className="stock">
      <span className="face">
        <MethodIcon code={item.code} />
        {preview && (
          <span className="flight-name">
            {previewLines(item.title).map((line, index) => (
              <span key={index}>{line}</span>
            ))}
          </span>
        )}
      </span>
    </span>
  )
}

function light(e: PointerEvent<HTMLElement>) {
  if (e.pointerType === 'touch') return
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--px', e.clientX - rect.x + 'px')
  e.currentTarget.style.setProperty('--py', e.clientY - rect.y + 'px')
}

interface Props {
  chapters: Chapter[]
  current: Reading | null
  pick: (item: Reading, start: Origin) => void
}

type Preview = { item: Reading; origin: Origin; keyboard: boolean }

function previewPosition({ origin }: Preview): CSSProperties {
  const rail = document.querySelector('.rail')!.getBoundingClientRect()
  const size = Math.min(122, Math.max(98, rail.width * 0.23), innerHeight * 0.52)
  const bounds = document.querySelector('.catalog')!.getBoundingClientRect()
  const x = Math.min(bounds.right - size * 0.57, Math.max(bounds.left + size * 0.57, origin.x))
  const y = Math.min(innerHeight - size * 0.78, Math.max(size * 0.78, origin.y))
  return {
    left: x,
    top: y,
    width: size,
    '--from-x': origin.x - x + 'px',
    '--from-y': origin.y - y + 'px',
    '--from-scale': origin.width / size,
  } as CSSProperties
}

export function Deck({ chapters, current, pick }: Props) {
  const [peek, setPeek] = useState<Preview | null>(null)
  const layer = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const dismiss = () => setPeek(null)
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') dismiss()
    }
    window.addEventListener('scroll', dismiss, true)
    window.addEventListener('resize', dismiss)
    window.addEventListener('blur', dismiss)
    window.addEventListener('keydown', escape)
    return () => {
      window.removeEventListener('scroll', dismiss, true)
      window.removeEventListener('resize', dismiss)
      window.removeEventListener('blur', dismiss)
      window.removeEventListener('keydown', escape)
    }
  }, [])

  function tilt(e: PointerEvent<HTMLButtonElement>) {
    if (!layer.current || e.pointerType === 'touch') return
    const rect = e.currentTarget.getBoundingClientRect()
    const u = (e.clientX - rect.x) / rect.width
    const v = (e.clientY - rect.y) / rect.height
    const style = layer.current.style
    style.setProperty('--rx', (0.5 - v) * 32 + 'deg')
    style.setProperty('--ry', (u - 0.5) * 42 + 'deg')
    style.setProperty('--spec-x', u * 100 + '%')
    style.setProperty('--spec-y', v * 100 + '%')
  }

  return (
    <>
      <div className="catalog">
        {chapters.map((chapter) => (
          <section
            className="chapter"
            key={chapter.code}
            data-chapter={chapter.code}
            onPointerMove={light}
            aria-labelledby={'chapter-' + chapter.code}
          >
            <h2 id={'chapter-' + chapter.code}>
              <span>{chapter.code}</span>
              {chapter.title}
            </h2>
            <div className="cards">
              {chapter.items.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  data-card={item.code}
                  className="card"
                  aria-label={item.title}
                  aria-current={current === item ? 'true' : undefined}
                  aria-controls="main"
                  onPointerEnter={(e) => {
                    if (e.pointerType !== 'touch' && !document.querySelector('main[data-flying]'))
                      setPeek({ item, origin: center(e.currentTarget), keyboard: false })
                  }}
                  onPointerMove={tilt}
                  onPointerLeave={() => setPeek(null)}
                  onFocus={(e) => {
                    if (e.currentTarget.matches(':focus-visible'))
                      setPeek({ item, origin: center(e.currentTarget), keyboard: true })
                  }}
                  onBlur={() => setPeek((prev) => (prev?.keyboard ? null : prev))}
                  onClick={(e) => {
                    const origin = center(
                      peek?.item === item && layer.current ? layer.current : e.currentTarget,
                    )
                    setPeek(null)
                    pick(item, origin)
                  }}
                >
                  <CardFace item={item} />
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
      {peek && (
        <div
          className="peek"
          ref={layer}
          key={peek.item.code}
          data-chapter={peek.item.code.slice(0, 2)}
          aria-hidden="true"
          style={previewPosition(peek)}
        >
          <CardFace item={peek.item} preview />
        </div>
      )}
    </>
  )
}
