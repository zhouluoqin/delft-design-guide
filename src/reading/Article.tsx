import type { CSSProperties } from 'react'
import type { Reading } from './Notebook'
import { asset } from './assets'

function paragraph(text: string, i: number) {
  if (
    /^(该.{2}的目的是什么|模型说明|主要流程|提示(与关注)?|.{2}的局限性|何时使用此方法|如何使用此方法|\d+\..+？)$/.test(
      text,
    )
  )
    return <h2 key={i}>{text}</h2>
  if (/^[\u4e00-\u9fa5]{2,10}$/.test(text)) return <h3 key={i}>{text}</h3>
  const step = text.match(/^(步骤\d+|阶段\d+)/)
  if (step)
    return (
      <p key={i}>
        <strong>{step[0]}</strong>　{text.slice(step[0].length)}
      </p>
    )
  return <p key={i}>{text}</p>
}

export function Article({ item, open }: { item: Reading; open: (path: string, label: string) => void }) {
  function plate(path: string, label: string, main = false) {
    return (
      <figure key={path} className={main ? 'opening' : 'detail'}>
        <button
          className="open-picture"
          onClick={() => open(path, label)}
          aria-label={'查看全图 ' + label}
          aria-haspopup="dialog"
        >
          <img
            src={asset(path)}
            loading={main ? 'eager' : 'lazy'}
            alt={label}
            style={main ? ({ '--paper-top': 100 * item.top_margin + '%' } as CSSProperties) : undefined}
          />
        </button>
      </figure>
    )
  }

  return (
    <article className="main-column" data-code={item.code}>
      {plate(item.images.spread, item.title + '插图', true)}
      {item.lead && <p>{item.lead}</p>}
      {item.body.split('\n').filter(Boolean).map(paragraph)}
      {item.images.extras.map((fig) => plate(fig.path, fig.caption))}
    </article>
  )
}
