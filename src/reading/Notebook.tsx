import { useLayoutEffect, useRef, useState } from 'react'
import { asset } from './assets'
import { Introduction } from './Introduction'
import { CoreDiagram } from './CoreDiagram'
import { present } from './motion'
import { Article } from './Article'
import { Deck, CardFace, type Origin } from './Deck'

export interface Reading {
  code: string
  title: string
  top_margin: number
  lead: string
  body: string
  images: { spread: string; extras: { path: string; caption: string }[] }
}

export interface Chapter {
  code: string
  title: string
  items: Reading[]
}

export default function Notebook({ chapters }: { chapters: Chapter[] }) {
  const [view, select] = useState<{ current: Reading | null; start: Origin | null }>({
    current: null,
    start: null,
  })
  const { current, start } = view
  const title = current?.title ?? '本书使用指南'
  const [picture, show] = useState<{ path: string; label: string }>()
  const chapter = chapters.find((c) => c.code === current?.code.slice(0, 2))
  const main = useRef<HTMLElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const rail = useRef<HTMLElement>(null)
  const masthead = useRef<HTMLElement>(null)

  // Register every illustration to the first plate so the cards stay still when switching.
  useLayoutEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const width = entry.target.nextElementSibling!.getBoundingClientRect().width
      const gap = width * chapters[0].items[0].top_margin
      rail.current?.style.setProperty('--mast-height', entry.borderBoxSize[0].blockSize + gap + 'px')
      masthead.current?.parentElement?.style.setProperty('--plate-gap', gap + 'px')
    })
    observer.observe(masthead.current!, { box: 'border-box' })
    return () => observer.disconnect()
  }, [chapters])

  function pick(item: Reading, origin: Origin) {
    select({ current: item, start: origin })
  }
  function home() {
    select({ current: null, start: null })
    rail.current?.scrollTo(0, 0)
  }

  useLayoutEffect(() => {
    window.scrollTo(0, 0)
    document.title = title + ' · 代尔夫特设计指南 | HelloLuka'
    return present(main.current!, start)
  }, [view])

  useLayoutEffect(() => {
    if (picture) dialog.current?.showModal()
  }, [picture])

  function open(path: string, label: string) {
    show({ path, label })
  }

  return (
    <div className="reading-shell">
      <a className="skip-link" href="#main">
        跳到正文
      </a>
      <aside className="rail" ref={rail} aria-label="设计方法目录">
        <div className="identity">
          <a className="brand" href="https://helloluka.cn/" aria-label="HelloLuka 首页">
            HelloLuka.
          </a>
          <CoreDiagram home={home} />
        </div>
        <Deck chapters={chapters} current={current} pick={pick} />
      </aside>
      <nav className="site-navigation" aria-label="主导航">
        <a href="https://helloluka.cn/">首页</a>
        <a href="https://helloluka.cn/notes.html" aria-current="location">
          随笔
        </a>
        <a href="https://helloluka.cn/portfolio.html">项目</a>
      </nav>
      <main id="main" ref={main} tabIndex={-1} aria-labelledby="page-title" data-chapter={chapter?.code}>
        <header className="masthead" ref={masthead}>
          <div className="title-line">
            {current && (
              <span className="landing title-card" aria-hidden="true">
                <CardFace item={current} />
              </span>
            )}
            <h1 id="page-title" aria-live="polite" aria-atomic="true">
              {title}
            </h1>
          </div>
          <p className="colophon-dates">
            <span>代尔夫特设计指南</span>
            {chapter && <span>{chapter.title}</span>}
          </p>
        </header>
        {current ? <Article key={current.code} item={current} open={open} /> : <Introduction />}
        {current && (
          <div className="flight" aria-hidden="true">
            <CardFace item={current} preview />
          </div>
        )}
      </main>
      <dialog
        ref={dialog}
        aria-label={picture?.label}
        onClose={() => show(undefined)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close()
        }}
      >
        {picture && (
          <>
            <button className="back" onClick={() => dialog.current?.close()}>
              ← 返回
            </button>
            <button
              className="full-image"
              onClick={(e) => e.currentTarget.classList.toggle('zoomed')}
              aria-label="切换图片尺寸"
            >
              <img src={asset(picture.path)} alt={picture.label} />
            </button>
          </>
        )}
      </dialog>
    </div>
  )
}
