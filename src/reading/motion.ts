import { center, type Origin } from './Deck'

// Each pair of frames exposes one complete line and a growing slice of the next.
function scan(block: HTMLElement, delay: number) {
  const height = block.getBoundingClientRect().height
  const lines = Math.max(1, Math.round(height / parseFloat(getComputedStyle(block).lineHeight)))
  const frames: Keyframe[] = []
  for (let i = 0; i < lines; i++) {
    const y = (100 * i) / lines + '%',
      bottom = (100 * (i + 1)) / lines + '%'
    for (const x of ['0%', '100%']) {
      frames.push({
        clipPath:
          'polygon(0 0,100% 0,100% ' + y + ', ' + x + ' ' + y + ', ' + x + ' ' + bottom + ',0 ' + bottom + ')',
        offset: (i + Number(x === '100%')) / lines,
      })
    }
  }
  return block.animate(frames, {
    duration: block.tagName === 'H1' ? 330 : Math.min(1000, lines * 98),
    delay,
    fill: 'backwards',
  })
}

function lift(flight: HTMLElement, start: Origin, target: HTMLElement) {
  const dest = center(target)
  const width = flight.offsetWidth
  const midX = Math.min(innerWidth - width * 0.6, dest.x + Math.min(264, (innerWidth - dest.x) * 0.42))
  const midY = Math.min(innerHeight * 0.5, Math.max(150, innerHeight * 0.36))
  const pose = (x: number, y: number, s: number, turn: number, roll: number, pitch = 0) =>
    'translate3d(' +
    x +
    'px,' +
    y +
    'px,0) translate(-50%,-50%) perspective(820px) scale(' +
    s +
    ') rotateZ(' +
    roll +
    'deg) rotateX(' +
    pitch +
    'deg) rotateY(' +
    turn +
    'deg)'
  const length = 1460
  const timing = { duration: length, fill: 'both' as const }
  const hold = pose(midX, midY, 1, 0, 0)
  const track = flight.animate(
    [
      {
        offset: 0,
        transform: pose(start.x, start.y, start.width / width, start.width > 75 ? -360 : -180, 0),
        easing: 'cubic-bezier(.2,.62,.23,1)',
      },
      { offset: 0.32, transform: pose(midX, midY - 4, 1.045, 6, -3, 3), easing: 'ease-out' },
      { offset: 0.4, transform: hold },
      { offset: 0.66, transform: hold, easing: 'cubic-bezier(.5,0,.22,1)' },
      {
        offset: 0.96,
        transform: pose(dest.x, dest.y, (dest.width / width) * 0.96, 0, -10),
        easing: 'ease-out',
      },
      { offset: 1, transform: pose(dest.x, dest.y, dest.width / width, 0, -7) },
    ],
    timing,
  )
  flight.querySelector('.method-icon')!.animate(
    [
      { transform: 'none', offset: 0.2 },
      { transform: 'translateY(-30%) scale(.78)', offset: 0.35 },
      { transform: 'translateY(-30%) scale(.78)', offset: 0.68 },
      { transform: 'none', offset: 0.9 },
    ],
    timing,
  )
  flight.querySelector('.flight-name')!.animate(
    [
      { opacity: 0, offset: 0.31, clipPath: 'inset(0 100% 0 0)' },
      { opacity: 1, offset: 0.44, clipPath: 'inset(0 0% 0 0)' },
      { opacity: 1, offset: 0.67 },
      { opacity: 0, offset: 0.76 },
    ],
    timing,
  )
  return track
}

export function present(main: HTMLElement, start: Origin | null) {
  const flight = main.querySelector<HTMLElement>('.flight')
  const target = main.querySelector<HTMLElement>('.landing')
  let observer: IntersectionObserver | undefined
  const animations: Animation[] = []
  const reveal = () => {
    main.removeAttribute('data-flying')
    flight?.getAnimations({ subtree: true }).forEach((a) => a.cancel())
    animations.push(scan(main.querySelector('h1')!, 0), scan(main.querySelector('.colophon-dates')!, 330))
    const blocks = main.querySelectorAll<HTMLElement>('article :is(p,h2,h3,li,figure)')
    const began = performance.now()
    observer = new IntersectionObserver(
      (entries) => {
        let delay = Math.max(0, 430 - (performance.now() - began))
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const block = entry.target as HTMLElement
          observer?.unobserve(block)
          block.style.removeProperty('opacity')
          const animation =
            block.tagName === 'FIGURE'
              ? block.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 360, delay, fill: 'backwards' })
              : scan(block, delay)
          animations.push(animation)
          delay += Number(animation.effect?.getTiming().duration)
        }
      },
      { rootMargin: '0px 0px 48px' },
    )
    for (const block of blocks) {
      block.style.opacity = '0'
      observer.observe(block)
    }
  }
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    if (start && target && flight) {
      main.setAttribute('data-flying', '')
      lift(flight, start, target).onfinish = reveal
    } else reveal()
  }
  return () => {
    main.removeAttribute('data-flying')
    observer?.disconnect()
    main.querySelectorAll<HTMLElement>('article [style]').forEach((el) => el.style.removeProperty('opacity'))
    animations.forEach((a) => a.cancel())
    flight?.getAnimations({ subtree: true }).forEach((a) => {
      a.onfinish = null
      a.cancel()
    })
  }
}
