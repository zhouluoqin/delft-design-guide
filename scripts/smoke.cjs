const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const readings = require('../data/reading.json')
const items = readings.flatMap((c) => c.items)

;(async () => {
  fs.mkdirSync('raw', { recursive: true })
  const server = await (
    await import('vite')
  ).preview({ base: '/guide/', preview: { host: '127.0.0.1', port: 5191, strictPort: true } })
  const browser = await chromium.launch({ channel: 'chrome', headless: true })
  try {
    const p = await browser.newPage({ viewport: { width: 1440, height: 900 } })
    p.setDefaultTimeout(6000)
    const errors = []
    p.on('pageerror', (e) => errors.push(String(e)))
    p.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.url())
    })
    p.on('request', (r) => {
      if (!r.url().startsWith('http://127.0.0.1:') || r.url().includes('rhizome')) errors.push(r.url())
    })
    await p.addInitScript(() => localStorage.setItem('luka.delft.v1', '{"untouched":true}'))
    await p.goto(process.argv[2] || 'http://127.0.0.1:5191/guide/', { waitUntil: 'networkidle' })
    const card = (c) => p.locator('[data-card="' + c + '"]')
    async function checkImageLayout(code) {
      const images = p.locator('article[data-code="' + code + '"] img')
      await images.first().waitFor({ state: 'attached' })
      const failures = await images.evaluateAll(async (list) => {
        await Promise.all(
          list.map((img) => {
            img.loading = 'eager'
            return img.decode()
          }),
        )
        const column = document.querySelector('article').getBoundingClientRect()
        return list
          .filter((img) => {
            const rect = img.getBoundingClientRect()
            const expectedHeight = (column.width * img.naturalHeight) / img.naturalWidth
            return (
              Math.abs(rect.left - column.left) > 1 ||
              Math.abs(rect.width - column.width) > 1 ||
              Math.abs(rect.height - expectedHeight) > 1
            )
          })
          .map((img) => img.src)
      })
      assert.deepEqual(failures, [], 'Image layout for ' + code + ' at ' + p.viewportSize().width + 'px')
    }
    const shot = async (name, delay = 520) => {
      await p.evaluate(() => document.fonts.ready)
      await p.waitForTimeout(delay)
      await p.screenshot({ path: 'raw/' + name + '.png' })
    }
    await card(items[0].code).waitFor()
    assert.equal(await p.locator('.card').count(), items.length)
    assert.equal(await p.locator('.chapter').count(), readings.length)
    const pictograms = await p.locator('.card svg').evaluateAll((nodes) => nodes.map((el) => el.innerHTML))
    assert.equal(new Set(pictograms).size, items.length)
    assert(pictograms.every(Boolean))
    const home = p.locator('.diagram')
    const title = p.locator('h1')
    const settled = () => p.locator('main:not([data-flying])').waitFor()
    assert.equal(await title.textContent(), '本书使用指南')
    assert.equal(await p.locator('.introduction li').count(), 7)
    assert.equal(
      await p.locator('.rail').evaluate((el) => getComputedStyle(el).backgroundColor),
      'rgb(255, 255, 255)',
    )
    assert.deepEqual(await home.locator('text').allTextContents(), ['人', '商业', '科技'])
    await shot('guide-home', 2530)
    const line = p.locator('.diagram polygon')
    const points = await line.getAttribute('points')
    await home.hover({ position: { x: 52, y: 53 } })
    await p.waitForTimeout(230)
    assert.notEqual(await line.getAttribute('points'), points)
    await card(items[0].code).click()
    await settled()
    await p.mouse.move(1000, 300)
    assert.equal(await p.locator('footer,.colophon-dates button').count(), 0)
    const sample = items.find((m) => m.code === '02-02') || items[Math.min(1, items.length - 1)]
    const target = card(sample.code)
    await shot('essay', 800)
    if (items[0].code === '01-01') {
      const edges = await p.evaluate(() => {
        const img = document.querySelector('.opening img')
        const bounds = img.getBoundingClientRect()
        const canvas = document.createElement('canvas')
        canvas.width = img.naturalWidth
        canvas.height = img.naturalHeight
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0)
        const pixels = ctx.getImageData(canvas.width / 2, 0, 1, canvas.height).data
        const row = pixels.findIndex((v, i) => i % 4 === 0 && v < 150) / 4
        return {
          graphic: bounds.top + (bounds.height * row) / canvas.height,
          group: document.querySelector('.chapter').getBoundingClientRect().top,
          bottom: document.querySelector('.catalog').getBoundingClientRect().bottom,
        }
      })
      console.log('1440 × 900', edges)
      assert(Math.abs(edges.graphic - edges.group) < 2 && edges.bottom <= 900)
    }
    await target.hover({ position: { x: 9, y: 12 } })
    await shot('tilt')
    const peek = p.locator('.peek')
    assert.equal(await peek.locator('.flight-name').textContent(), sample.title)
    assert((await peek.boundingBox()).width > (await target.boundingBox()).width * 1.5)
    assert((await p.locator('.catalog').evaluate((el) => Number(getComputedStyle(el).opacity))) < 0.5)
    const rotation = () => peek.locator('.stock').evaluate((el) => getComputedStyle(el).transform)
    const before = await rotation()
    await target.hover({ position: { x: 19, y: 27 } })
    await p.waitForTimeout(185)
    assert.notEqual(await rotation(), before)
    await p.mouse.move(970, 435)
    assert.equal(await peek.count(), 0)
    await target.hover()
    await p.waitForTimeout(310)
    assert.equal(await target.locator('.stock').evaluate((el) => getComputedStyle(el, '::after').opacity), '1')
    await target.click()
    assert.equal(await peek.count(), 0)
    const icon = p.locator('.title-card')
    await p.mouse.move(1000, 430)
    await shot('flight', 620)
    assert.equal(await title.isVisible(), false)
    assert.equal(await p.locator('.flight-name').textContent(), sample.title)
    assert((await p.locator('.flight').boundingBox()).width > 90)
    await settled()
    assert.equal(await title.textContent(), sample.title)
    assert((await icon.boundingBox()).x < (await title.boundingBox()).x)
    await shot('landed', 900)
    assert.equal(
      await p
        .locator('.opening img')
        .getAttribute('src')
        .then((src) => src.endsWith(sample.images.spread)),
      true,
    )
    assert.equal(await p.locator('.detail img').count(), sample.images.extras.length)
    assert((await p.locator('article').textContent()).includes(sample.lead))
    await p.locator('.opening button').click()
    await p.locator('.full-image').click()
    assert(await p.locator('.zoomed').isVisible())
    await p.locator('.back').click()
    const firstParagraph = p.locator('article p').first()
    await firstParagraph.scrollIntoViewIfNeeded()
    await p.waitForFunction(() => {
      const block = document.querySelector('article p')
      return getComputedStyle(block).opacity === '1' && !block.getAnimations().length
    })
    const long = items.reduce((a, b) => (a.title.length > b.title.length ? a : b))
    for (const edge of [items.at(-1), long]) {
      await card(edge.code).hover()
      await p.waitForTimeout(350)
      const r = await peek.locator('.stock').boundingBox()
      const rail = await p.locator('.rail').boundingBox()
      assert(
        r.x >= 0 && r.y >= 0 && r.x + r.width <= rail.width && r.y + r.height <= rail.height,
        JSON.stringify(r),
      )
      assert.equal(await peek.locator('.flight-name').textContent(), edge.title)
    }
    for (const example of items.filter((item) => item === long || item.code === '05-05')) {
      await card(example.code).click()
      await shot(example === long ? 'flight-long' : 'flight-brainstorm', 680)
      assert.equal(await p.locator('.flight-name').textContent(), example.title)
      const nameBox = await p.locator('.flight-name').boundingBox()
      const flightBox = await p.locator('.flight').boundingBox()
      const glyphBox = await p.locator('.flight svg').boundingBox()
      assert(
        nameBox.y >= glyphBox.y + glyphBox.height &&
          nameBox.y + nameBox.height <= flightBox.y + flightBox.height,
        JSON.stringify({ nameBox, flightBox, glyphBox }),
      )
      await settled()
    }
    await p.evaluate(() => window.scrollTo(0, 800))
    await card(items[0].code).click()
    await target.click()
    await card(items[0].code).click()
    await settled()
    await p.waitForTimeout(600)
    assert.equal(await p.evaluate(() => scrollY), 0)
    assert.equal(await p.locator('h1').textContent(), items[0].title)
    assert.equal(await icon.evaluate((el) => el.getAnimations().length), 0)
    assert.equal(await p.locator('[aria-current=true]').count(), 1)
    await home.click()
    assert.equal(await title.textContent(), '本书使用指南')
    await p.emulateMedia({ reducedMotion: 'reduce' })
    for (const [width, height] of [
      [2560, 1305],
      [1920, 1080],
      [1366, 768],
      [1280, 720],
      [1024, 768],
      [820, 850],
      [700, 760],
      [600, 800],
      [390, 844],
      [320, 640],
    ]) {
      await p.setViewportSize({ width, height })
      await p.locator('.rail,.catalog').evaluateAll((els) => els.forEach((el) => el.scrollTo(0, 0)))
      await home.click()
      if (width === 390 || width === 1920) await shot('home-' + width, 300)
      await card(items[0].code).click()
      await p.mouse.move(width - 6, height - 8)
      if (width > 688) {
        const aligned = await p.evaluate(() => {
          const start = document.querySelector('.brand').getBoundingClientRect().left
          const catalog = document.querySelector('.catalog').getBoundingClientRect()
          if (Math.abs(catalog.left - start) > 1) return false
          if (Math.abs(catalog.top - document.querySelector('.opening button').getBoundingClientRect().top) > 1)
            return false
          if (innerWidth >= 1024 && innerHeight >= 900 && catalog.bottom > innerHeight) return false
          return Array.from(document.querySelectorAll('.chapter')).every(
            (chapter) =>
              chapter.getBoundingClientRect().left >= start - 1 &&
              chapter.getBoundingClientRect().right <= catalog.right + 1 &&
              getComputedStyle(chapter).boxShadow === 'none' &&
              getComputedStyle(chapter, '::after').filter.includes('blur(') &&
              Array.from(chapter.querySelectorAll('.card')).every(
                (card) => card.getBoundingClientRect().left >= start,
              ),
          )
        })
        assert(aligned, 'Chapter alignment at ' + width)
      }
      if ([2560, 1366, 1024, 390].includes(width)) await shot('essay-' + width, 200)
      await target.evaluate((el) => el.click())
      await checkImageLayout(sample.code)
      await card(long.code).focus()
      await p.keyboard.press('Enter')
      assert.equal(await p.locator('h1').textContent(), long.title)
      assert.equal(await icon.evaluate((el) => el.getAnimations().length), 0)
      const dimensions = await p.evaluate(() => {
        const rect = (name) => document.querySelector(name).getBoundingClientRect()
        const overflow = document.documentElement.scrollWidth - innerWidth
        const edge = innerWidth > 688 ? rect('nav').left : innerWidth
        const iconRight = rect('.title-card').right
        const titleRight = rect('h1').right
        return { overflow, edge, iconRight, titleRight }
      })
      assert(
        dimensions.overflow <= 1 && Math.max(dimensions.iconRight, dimensions.titleRight) < dimensions.edge,
        JSON.stringify({ width, dimensions }),
      )
    }
    await p.setViewportSize({ width: 1366, height: 768 })
    await p.mouse.move(1000, 500)
    for (const m of items) {
      await card(m.code).evaluate((el) => el.click())
      await checkImageLayout(m.code)
      assert.equal(await p.locator('h1').textContent(), m.title)
      assert.equal(await p.locator('article .detail').count(), m.images.extras.length)
      assert.equal(await p.locator('footer,.colophon-dates button').count(), 0)
      assert.equal(
        await p.locator('.title-card svg').innerHTML(),
        await card(m.code).locator('svg').innerHTML(),
      )
    }
    assert.equal(await p.evaluate(() => localStorage.getItem('luka.delft.v1')), '{"untouched":true}')
    assert.deepEqual(errors, [])
    console.log(
      'PASS',
      readings.length,
      'chapters',
      items.length,
      'distinct icons, home, scan reveal, 10 sizes, hover, flight, rapid switch, keyboard, reduced motion and storage',
    )
  } finally {
    await browser.close()
    server.httpServer.close()
  }
})().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
