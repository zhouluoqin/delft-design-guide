import { center, type Origin } from './Deck'

export function present(main: HTMLElement, start: Origin | null) {
  if (!start || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const flight = main.querySelector<HTMLElement>('.flight')
  const target = main.querySelector<HTMLElement>('.landing')
  if (!flight || !target || !flight.animate) return

  main.setAttribute('data-flying', '')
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
  const descent = 0.66
  const timing = { duration: 1460, fill: 'both' as const }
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
      { offset: descent, transform: hold, easing: 'cubic-bezier(.5,0,.22,1)' },
      {
        offset: 0.96,
        transform: pose(dest.x, dest.y, (dest.width / width) * 0.96, 0, -10),
        easing: 'ease-out',
      },
      { offset: 1, transform: pose(dest.x, dest.y, dest.width / width, 0, -7) },
    ],
    timing,
  )
  const icon = flight.querySelector('.method-icon')!.animate(
    [
      { transform: 'translateY(-30%) scale(.78)', offset: 0 },
      { transform: 'translateY(-30%) scale(.78)', offset: descent },
      { transform: 'none', offset: 0.9 },
    ],
    timing,
  )

  // Switch the full title from the card to the page on the first frame of descent.
  const handoff = { duration: timing.duration * descent, easing: 'steps(1, end)', fill: 'both' as const }
  const name = flight.querySelector('.flight-name')!.animate({ visibility: ['visible', 'hidden'] }, handoff)
  const page = Array.from(main.querySelectorAll('.masthead, article'), (block) =>
    block.animate({ visibility: ['hidden', 'visible'] }, handoff),
  )

  function finish() {
    track.onfinish = track.oncancel = null
    main.removeAttribute('data-flying')
    for (const animation of [track, icon, name, ...page]) animation.cancel()
  }
  track.onfinish = track.oncancel = finish
  return finish
}
